// 13_中間総合演習（前半）

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================

const likeStatus = document.getElementById('like-status');
const likeBtn = document.getElementById('like-btn');

let likeCount = 0;

likeBtn.addEventListener('click', () => {
  likeBtn.classList.toggle('is-liked');
  if (likeBtn.classList.contains('is-liked')) {
    likeCount++;
    likeBtn.textContent = '♥ いいね済み';
  } else {
    likeCount--;
    likeBtn.textContent = '♡ いいねする';
  }

  likeStatus.textContent = `現在のいいね数：${likeCount}件`;
});

// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================

const pointDisplay = document.getElementById('point-display');
const rankBadge = document.getElementById('rank-badge');
const addPointBtn = document.getElementById('add-point-btn');
const resetPointBtn = document.getElementById('reset-point-btn');

let points = 0;

addPointBtn.addEventListener('click', () => {
  points += 15;
  pointDisplay.textContent = `現在のポイント：${points}pt`;
  rankBadge.classList.remove = 'is-silver';
  rankBadge.classList.remove = 'is-gold';

  if (points >= 60) {
    rankBadge.textContent = 'ゴールド会員';
    rankBadge.classList.add = 'is-gold';
  } else if (points >= 30) {
    rankBadge.textContent = 'シルバー会員';
    rankBadge.classList.add = 'is-silver';
  } else {
    rankBadge.textContent = 'ブロンズ会員';
  }
});

resetPointBtn.addEventListener('click', () => {
  points = 0;
  pointDisplay.textContent = `現在のポイント：0pt`;
  rankBadge.textContent = 'ブロンズ会員';
  rankBadge.classList.remove = 'is-silver';
  rankBadge.classList.remove = 'is-gold';
});

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================

const passwordInput = document.getElementById('password-input');
const togglePwBtn = document.getElementById('toggle-pw-btn');

togglePwBtn.addEventListener('click', () => {
  const currentType = passwordInput.getAttribute('type');
  if (currentType === 'password') {
    passwordInput.setAttribute('type', 'text');
    passwordInput.textContent = '隠す';
  } else {
    passwordInput.setAttribute('type', 'password');
    passwordInput.textContent = '表示する';
  }
});
// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================

const itemInput = document.getElementById('item-input');
const addItemBtn = document.getElementById('add-item-btn');
const itemList = document.getElementById('item-list');
const items = [];

addItemBtn.addEventListener('click', () => {
  const value = itemInput.value;

  if (value !== '') {
    items.push(value);
    itemInput.value = '';
  }
  let listHtml = '';

  for (let v = 0; v < items.length; v++) {
    listHtml += `<li>${items[v]}</li>`;
  }
  itemList.innerHTML = listHtml;
});
// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================

const sizeBtn = document.querySelectorAll('.size-btn');
const sizeResult = document.getElementById('size-result');

for (let i = 0; i < sizeBtn.length; i++) {
  sizeBtn[i].addEventListener('click', () => {
    for (let j = 0; j < sizeBtn.length; j++) {
      sizeBtn[j].classList.remove('is-active');
    }

    sizeBtn[i].classList.add('is-active');
    sizeResult.textContent = `選択中のサイズ：${sizeBtn[i].textContent}`;
  });
}
