// utils/pinyin-data.js
// 声母数据
const SHENGMU = [
  { py: 'b', char: '玻', speech: '玻' },
  { py: 'p', char: '坡', speech: '坡' },
  { py: 'm', char: '摸', speech: '摸' },
  { py: 'f', char: '佛', speech: '佛' },
  { py: 'd', char: '得', speech: '得' },
  { py: 't', char: '特', speech: '特' },
  { py: 'n', char: '讷', speech: '讷' },
  { py: 'l', char: '勒', speech: '勒' },
  { py: 'g', char: '歌', speech: '歌' },
  { py: 'k', char: '科', speech: '科' },
  { py: 'h', char: '喝', speech: '喝' },
  { py: 'j', char: '基', speech: '基' },
  { py: 'q', char: '欺', speech: '欺' },
  { py: 'x', char: '希', speech: '希' },
  { py: 'zh', char: '知', speech: '知' },
  { py: 'ch', char: '蚩', speech: '蚩' },
  { py: 'sh', char: '狮', speech: '狮' },
  { py: 'r', char: '日', speech: '日' },
  { py: 'z', char: '资', speech: '资' },
  { py: 'c', char: '雌', speech: '雌' },
  { py: 's', char: '丝', speech: '丝' },
  { py: 'y', char: '衣', speech: '衣' },
  { py: 'w', char: '乌', speech: '乌' },
];

// 单韵母
const DAN_YUNMU = [
  { py: 'a', char: '啊', speech: '啊' },
  { py: 'o', char: '喔', speech: '喔' },
  { py: 'e', char: '鹅', speech: '鹅' },
  { py: 'i', char: '衣', speech: '衣' },
  { py: 'u', char: '乌', speech: '乌' },
  { py: 'ü', char: '迂', speech: '迂' },
];

// 复韵母
const FU_YUNMU = [
  { py: 'ai', char: '哀', speech: '哀' },
  { py: 'ei', char: '诶', speech: '诶' },
  { py: 'ui', char: '威', speech: '威' },
  { py: 'ao', char: '熬', speech: '熬' },
  { py: 'ou', char: '欧', speech: '欧' },
  { py: 'iu', char: '优', speech: '优' },
  { py: 'ie', char: '耶', speech: '耶' },
  { py: 'üe', char: '约', speech: '约' },
];

// 鼻韵母
const BI_YUNMU = [
  { py: 'an', char: '安', speech: '安' },
  { py: 'en', char: '恩', speech: '恩' },
  { py: 'in', char: '因', speech: '因' },
  { py: 'un', char: '温', speech: '温' },
  { py: 'ün', char: '晕', speech: '晕' },
  { py: 'ang', char: '昂', speech: '昂' },
  { py: 'eng', char: '亨', speech: '亨' },
  { py: 'ing', char: '英', speech: '英' },
  { py: 'ong', char: '翁', speech: '翁' },
];

// 特殊韵母
const TE_YUNMU = [
  { py: 'er', char: '耳', speech: '耳' },
];

// 整体认读
const ZHENGTI = [
  { py: 'zhi', char: '织', speech: '织' },
  { py: 'chi', char: '吃', speech: '吃' },
  { py: 'shi', char: '狮', speech: '狮' },
  { py: 'ri', char: '日', speech: '日' },
  { py: 'zi', char: '资', speech: '资' },
  { py: 'ci', char: '刺', speech: '刺' },
  { py: 'si', char: '丝', speech: '丝' },
  { py: 'yi', char: '衣', speech: '衣' },
  { py: 'wu', char: '屋', speech: '屋' },
  { py: 'yu', char: '雨', speech: '雨' },
  { py: 'ye', char: '椰', speech: '椰' },
  { py: 'yue', char: '月', speech: '月' },
  { py: 'yuan', char: '圆', speech: '圆' },
  { py: 'yin', char: '印', speech: '印' },
  { py: 'yun', char: '云', speech: '云' },
  { py: 'ying', char: '鹰', speech: '鹰' },
];

// 四声数据
const TONES = {
  a: [
    { num: '第一声', py: 'ā', char: '啊', speech: '啊（第一声）', tone: 1 },
    { num: '第二声', py: 'á', char: '啊', speech: '啊（第二声）', tone: 2 },
    { num: '第三声', py: 'ǎ', char: '啊', speech: '啊（第三声）', tone: 3 },
    { num: '第四声', py: 'à', char: '啊', speech: '啊（第四声）', tone: 4 },
  ],
  i: [
    { num: '第一声', py: 'yī', char: '一', speech: '一', tone: 1 },
    { num: '第二声', py: 'yí', char: '移', speech: '移', tone: 2 },
    { num: '第三声', py: 'yǐ', char: '以', speech: '以', tone: 3 },
    { num: '第四声', py: 'yì', char: '意', speech: '意', tone: 4 },
  ],
  u: [
    { num: '第一声', py: 'wū', char: '乌', speech: '乌', tone: 1 },
    { num: '第二声', py: 'wú', char: '无', speech: '无', tone: 2 },
    { num: '第三声', py: 'wǔ', char: '五', speech: '五', tone: 3 },
    { num: '第四声', py: 'wù', char: '雾', speech: '雾', tone: 4 },
  ],
};

module.exports = { SHENGMU, DAN_YUNMU, FU_YUNMU, BI_YUNMU, TE_YUNMU, ZHENGTI, TONES };
