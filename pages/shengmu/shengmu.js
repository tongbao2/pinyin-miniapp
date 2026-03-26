// pages/shengmu/shengmu.js
const { SHENGMU } = require('../../utils/pinyin-data');
const tts = require('../../utils/tts');

Page({
  data: {
    list: SHENGMU,
    playingId: '',
    showToast: false,
    toastText: '',
  },

  _toastTimer: null,

  onCardTap(e) {
    const item = e.currentTarget.dataset.item;
    wx.vibrateShort({ type: 'light' });

    this.setData({ playingId: item.py });
    this._showToast('正在播放：' + item.char);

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

  onUnload() {
    tts.stop();
  },

  onHide() {
    tts.stop();
    this.setData({ playingId: '', showToast: false });
  }
});
