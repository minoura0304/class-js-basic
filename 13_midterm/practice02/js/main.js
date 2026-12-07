// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchResult = document.getElementById('lunch-result');
const lunchBtn = document.getElementById('lunch-btn');

const lunchMenus = [
  'カレーライス',
  '醤油ラーメン',
  'ハンバーグ定食',
  'サーモン丼',
  'パスタ',
];

lunchBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * lunchMenus.length);
  lunchResult.textContent = lunchMenus[randomIndex];
});

// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================

const themeBox = document.getElementById('theme-box');
const themeName = document.getElementById('theme-name');
const themeBtn = document.getElementById('theme-btn');

const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = [
  'オーシャンブルー',
  'フォレストグリーン',
  'サクラピンク',
  'ナイトダーク',
];

let lastThemeIndex = -1;

themeBtn.addEventListener('click', () => {
  let newThemeIndex = Math.floor(Math.random() * themeClasses.length);
  while (newThemeIndex === lastThemeIndex) {
    newThemeIndex = Math.floor(Math.random() * themeClasses.length);
  }

  themeName.textContent = `現在のテーマ：${themeLabels[newThemeIndex]}`;

  lastThemeIndex = newThemeIndex;
});
// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================

const gachaResult = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');

const prizes = [
  '特賞：ワイヤレスヘッドホン',
  '1等：ギフト券 3,000円分',
  '2等：オリジナルマグカップ',
  '3等：ロゴステッカー',
];

gachaBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * prizes.length);
  const picked = prizes.splice(randomIndex, 1)[0];
  gachaResult.textContent = `${picked}`;
  gachaRemaining.textContent = `残りの景品：${prizes.length}個`;

  if (prizes.length === 0) {
    gachaRemaining.textContent = 'すべての景品が終了しました';
    gachaBtn.setAttribute('disabled', 'true');
  }
});

// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================

const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

const calcDiscountPrice = (price, rate) => {
  const taxed = Math.floor((price * (100 - rate)) / 100);
  return taxed;
};

itemABtn.addEventListener('click', () => {
  const price = 10000;
  const rate = 20;
  const total = calcDiscountPrice(price, rate);

  discountResult.textContent = `割引後価格：${total}円`;
});
itemBBtn.addEventListener('click', () => {
  const price = 15000;
  const rate = 30;
  const total = calcDiscountPrice(price, rate);

  discountResult.textContent = `割引後価格：${total}円`;
});

// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================

const ticketTypeBtn = document.querySelector('.ticket-type-btn');
const lateShowBtn = document.getElementById('late-show-btn');
const ticketMinus = document.getElementById('ticket-minus');
const ticketPlus = document.getElementById('ticket-plus');
const ticketCountOpen = document.getElementById('ticket-count');
const ticketTotal = document.getElementById('ticket-total');

const ticketType = [1800, 1500, 1000];

let ticketIndex = 0;
let ticketCount = 1;
let isLateShow = false;

const calcTicketPrice = (ticketIndex, ticketCount, isLateShow) => {
  const unitPrice = ticketType[index];
  let totalPrice = unitPrice * count;
  if (isLate === true) {
    totalPrice = Math.floor(totalPrice * 0.8);
  }
  return ticketTaxed;
};
