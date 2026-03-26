// utils/tts.js
// 微信小程序 TTS 工具 - 使用 wx.createInnerAudioContext + 文字转语音
// 优先使用微信内置 TTS（wx.textToSpeech），降级到 innerAudioContext

let currentCtx = null;

/**
 * 播放文字发音
 * @param {string} text - 要朗读的文字
 * @param {Function} onStart - 开始播放回调
 * @param {Function} onEnd - 播放结束回调
 */
function speak(text, onStart, onEnd) {
  // 停止当前播放
  if (currentCtx) {
    try { currentCtx.stop(); currentCtx.destroy(); } catch (e) {}
    currentCtx = null;
  }

  // 优先使用 wx.textToSpeech（需要用户授权）
  if (wx.textToSpeech) {
    wx.textToSpeech({
      lang: 'zh_CN',
      tts: true,
      content: text,
      success(res) {
        const ctx = wx.createInnerAudioContext();
        currentCtx = ctx;
        ctx.src = res.filename;
        ctx.onPlay(() => { onStart && onStart(); });
        ctx.onEnded(() => { onEnd && onEnd(); ctx.destroy(); currentCtx = null; });
        ctx.onError(() => { onEnd && onEnd(); ctx.destroy(); currentCtx = null; });
        ctx.play();
      },
      fail() {
        // 降级：直接用 innerAudioContext 播放在线 TTS
        speakFallback(text, onStart, onEnd);
      }
    });
  } else {
    speakFallback(text, onStart, onEnd);
  }
}

/**
 * 降级方案：使用百度 TTS 在线接口
 */
function speakFallback(text, onStart, onEnd) {
  const encoded = encodeURIComponent(text);
  // 使用免费的 TTS 接口（百度语音合成，无需 key 的简版）
  const url = `https://tts.baidu.com/text2audio?lan=zh&ie=UTF-8&spd=4&text=${encoded}`;

  const ctx = wx.createInnerAudioContext();
  currentCtx = ctx;
  ctx.src = url;
  ctx.onPlay(() => { onStart && onStart(); });
  ctx.onEnded(() => { onEnd && onEnd(); ctx.destroy(); currentCtx = null; });
  ctx.onError((err) => {
    console.error('TTS 播放失败', err);
    onEnd && onEnd();
    ctx.destroy();
    currentCtx = null;
    // 最终降级：震动反馈
    wx.vibrateShort({ type: 'light' });
  });
  ctx.play();
}

/**
 * 停止当前播放
 */
function stop() {
  if (currentCtx) {
    try { currentCtx.stop(); currentCtx.destroy(); } catch (e) {}
    currentCtx = null;
  }
}

module.exports = { speak, stop };
