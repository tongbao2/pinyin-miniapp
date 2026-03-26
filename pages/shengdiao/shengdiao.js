// pages/shengdiao/shengdiao.js
const { TONES } = require('../../utils/pinyin-data');
const tts = require('../../utils/tts');

Page({
  data: {
    tonesA: TONES.a,
    tonesI: TONES.i,
    tonesU: TONES.u,
    playingId: '',
    showToast: false,
    toastText: '',
  },

  _toastTimer: null,

  onToneTap(e) {
    const item = e.currentTarget.dataset.item;
    const group = e.currentTarget.dataset.group;
    const id = group + '_' + item.tone;
    wx.vibrateShort({ type: 'light' });

    this.setData({ playingId: id });
    this._showToast(item.num + '：' + item.char);

    tts.speak(
      item.speech,
      () => {},
      () => {
        this.setData({ playingId: '' });
        this._hideToast();
      }
    );
  },

  _showToast(text) {
    clearTimeout(this._toastTimer);
    this.setData({ toastText: text, showToast: true });
  },

  _hideToast() {
    this._toastTimer = setTimeout(() => {
      this.setData({ showToast: false });
    }, 600);
  },

  onHide() {
    tts.stop();
    this.setData({ playingId: '', showToast: false });
  },

  onUnload() {
    tts.stop();
  }
});
