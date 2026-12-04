// ToDoの保存先。ブラウザごとにデータが分かれます。
const STORAGE_KEY = 'todo-starter-basic-v1';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

// 保存済みのToDoを読み込みます。
let todos = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) todos = saved;
} catch (error) {
  todos = [];
}

// 画面を最初に表示します。
showTodos();

// 「追加」を押したときの処理
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === '') return;

  todos.push({ id: Date.now().toString() + Math.random(), text: text, done: false });
  input.value = '';
  saveTodos();
  input.focus();
});

// データを保存し、一覧を表示し直します。
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  showTodos();
}

// ToDo一覧を画面に表示します。
function showTodos() {
  list.replaceChildren();
  emptyMessage.hidden = todos.length !== 0;

  for (const todo of todos) {
    const row = document.createElement('li');
    row.className = 'todo-item' + (todo.done ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.setAttribute('aria-label', todo.text + 'を完了にする');
    checkbox.addEventListener('change', function () {
      todo.done = checkbox.checked;
      saveTodos();
    });

    const label = document.createElement('span');
    label.className = 'todo-text';
    label.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', function () {
      todos = todos.filter(function (item) {
        return item.id !== todo.id;
      });
      saveTodos();
    });

    row.append(checkbox, label, deleteButton);
    list.append(row);
  }
}
