// pages/yunmu/yunmu.js
const { DAN_YUNMU, FU_YUNMU, BI_YUNMU, TE_YUNMU } = require('../../utils/pinyin-data');
const tts = require('../../utils/tts');

Page({
  data: {
    danList: DAN_YUNMU,
    fuList: FU_YUNMU,
    biList: BI_YUNMU,
    teList: TE_YUNMU,
    playingId: '',
    showToast: false,
    toastText: '',
  },

  _toastTimer: null,

  onCardTap(e) {
    const item = e.currentTarget.dataset.item;
    const group = e.currentTarget.dataset.group;
    const id = group + '_' + item.py;
    wx.vibrateShort({ type: 'light' });

    this.setData({ playingId: id });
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

  onHide() {
    tts.stop();
    this.setData({ playingId: '', showToast: false });
  },

  onUnload() {
    tts.stop();
  }
});
