const memoBtn = document.querySelectorAll('.memo-btn');

for (let i = 0; i < memoBtn.length; i++) {
  memoBtn[i].addEventListener('click', () => {
    memoBtn[i].parentElement.classList.toggle('is-active');
    memoBtn[i].nextElementSibling.classList.toggle('is-visible');
  });
}

// ーーー⭐︎練習⭐︎ーーー
const faqQuestion = document.querySelector('.faq-question');

for (let i = 0; i < faqQuestion.length; i++) {
  faqQuestion[i].addEventListener('click', () => {
    faqQuestion[i].closest('.faq-item').classList.toggle('is-active');
  });
}
