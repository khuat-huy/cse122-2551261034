const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoFooter = document.getElementById("todo-footer");

let nextId = 4;
let todos = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false },
];

function updateFooterCount() {
  const remaining = todos.filter((item) => !item.done).length;
  todoFooter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = todo.done ? "todo-item done" : "todo-item";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "todo-toggle";
  toggleBtn.setAttribute("aria-pressed", String(todo.done));
  toggleBtn.addEventListener("click", () => {
    toggleTodo(todo.id);
  });

  const checkBox = document.createElement("span");
  checkBox.className = "check-box";
  checkBox.setAttribute("aria-hidden", "true");

  const textSpan = document.createElement("span");
  textSpan.className = "todo-text";
  textSpan.textContent = todo.title;

  toggleBtn.append(checkBox, textSpan);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá ${todo.title}`);
  deleteBtn.addEventListener("click", () => {
    deleteTodo(todo.id);
  });

  li.append(toggleBtn, deleteBtn);
  return li;
}

function renderTodos() {
  if (todos.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "todo-empty";
    emptyItem.textContent = "Chưa có công việc nào. Hãy thêm việc mới!";
    todoList.replaceChildren(emptyItem);
    updateFooterCount();
    return;
  }

  const fragment = document.createDocumentFragment();
  todos.forEach((todo) => {
    fragment.appendChild(createTodoElement(todo));
  });
  todoList.replaceChildren(fragment);
  updateFooterCount();
}

function addTodo(title) {
  const trimmed = title.trim();
  if (!trimmed) {
    return;
  }

  todos.push({
    id: nextId,
    title: trimmed,
    done: false,
  });
  nextId += 1;
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((item) =>
    item.id === id ? { ...item, done: !item.done } : item
  );
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((item) => item.id !== id);
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

renderTodos();
