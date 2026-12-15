const countdownDisplay = document.getElementById('countdown-display');
const countdownStatus = document.getElementById('countdown-status');
const countdownBtn = document.getElementById('countdown-btn');

let remainTime = 5;
let countdownId = null;

countdownBtn.addEventListener('click', () => {
  if (countdownId !== null) {
    return;
  }
  remainTime = 5;
  countdownBtn.textContent = '0';
  countdownDisplay.classList.remove('is-finished');
  countdownBtn.textContent = '計測中...';

  setInterval(() => {
    countdownDisplay.textContent = `${remainTime--}`;
  }, 1000);
});
