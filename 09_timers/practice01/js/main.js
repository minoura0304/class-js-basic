const copyBtn = document.getElementById('copy-btn');
let copyTimerId = null;

copyBtn.addEventListener('click', () => {
  if (copyTimerId !== null) {
    clearTimeout(copyTimerId);
  }
  copyTimerId = setTimeout(() => {
    copyBtn.textContent = 'URLをコピー';
    copyBtn.classList.remove('is-copied');
    copyTimerId = null;
  }, 2000);

  copyBtn.textContent = 'コピーしました';
  copyBtn.classList.add('is-copied');
});

const counterDisplay = document.getElementById('counter-display');
const counterStartBtn = document.getElementById('counter-start-btn');
let count = 0;
let counterTimeId = null;

counterStartBtn.addEventListener('click', () => {
  if (counterTimeId !== null) {
    clearInterval(counterTimeId);
    // return;
  }
  counterTimeId = setInterval(() => {
    count++;
    counterDisplay.textContent = `現在のカウント：${count}`;
  }, 1000);
});

const timeId = setInterval(() => {
  console.log('実行');
}, 1000);

console.log(timeId);
clearInterval(timeId);

// ⭐︎練習⭐︎
const saveBtn = document.getElementById('save-btn');
const toast = document.getElementById('toast');
let toastTimerId = null;

saveBtn.addEventListener('click', () => {
  if (toastTimerId !== null) {
    clearTimeout(copyTimerId);
  }
  toast.classList.add('is-visible');

  toastTimerId = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
});

// ⭐︎練習⭐︎
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

let seconds = 0;
let stopwatchId = null;

const stopTimer = () => {
  if (stopwatchId !== null) {
    clearInterval(stopwatchId);
    stopwatchId = null;
  }
};

startBtn.addEventListener('click', () => {
  if (stopwatchId !== null) {
    return;
  }

  stopwatchId = setInterval(() => {
    seconds++;
    timerDisplay.textContent = seconds;
  }, 1000);
});
stopBtn.addEventListener('click', () => {
  stopTimer();
});

resetBtn.addEventListener('click', () => {
  stopTimer();
  seconds = 0;
  timerDisplay.textContent = '0';
});
