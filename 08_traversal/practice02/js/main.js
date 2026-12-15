const fontSwitcher = document.getElementById('font-switcher');

fontSwitcher.addEventListener('click', (e) => {
  const targetBtn = e.target.closest('.font-btn');
  if (!targetBtn) {
    return;
  }
  console.log('クリックされたボタン:', targetBtn);
});

// 今までの書き方
// const fontBtn = document.querySelectorAll('.font-btn');
// for (let i = 0; i < fontBtn.length; i++) {
//   fontBtn[i].addEventListener('click', () => {});
// }

// ⭐︎練習⭐︎
const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value;
  if (taskText === '') {
    return;
  }

  taskList.innerHTML += `<li class="task-item">
            <span class="task-title">${taskText}</span>
            <button type="button" class="done-btn">完了</button>
          </li>`;

  taskInput.value = '';
});
taskList.addEventListener('click', (e) => {
  const doneBtn = e.target.closest('.done-btn');
  if (!doneBtn) {
    return;
  }

  const taskItem = doneBtn.closest('.task-item');
  taskItem.classList.toggle('is-done');

  if (taskItem.classList.contains('is-done')) {
    doneBtn.textContent = '戻す';
  } else {
    doneBtn.textContent = '完了';
  }
});

taskInput.addEventListener('click', (e) => {
  const doneBtn = e.target.closest('.done-btn');
  if (!doneBtn) {
    return;
  }
  console.log(doneBtn);
});
