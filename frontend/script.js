const API_URL = 'http://localhost:3000/todos';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

async function fetchTodos() {
  const response = await fetch(API_URL);
  const todos = await response.json();
  todoList.innerHTML = '';
  todos.forEach(todo => renderTodo(todo));
}

function renderTodo(todo) {
  const li = document.createElement('li');
  li.classList.add('todo-item');
  li.dataset.id = todo._id;

  const textSpan = document.createElement('span');
  textSpan.classList.add('todo-text');
  textSpan.textContent = todo.text;

  const editBtn = document.createElement('button');
  editBtn.classList.add('edit-btn');
  editBtn.textContent = 'Edit';
  editBtn.onclick = () => editTodo(li, todo);

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = 'Delete';
  deleteBtn.onclick = () => deleteTodo(todo._id, li);

  li.appendChild(textSpan);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

async function addTodo(e) {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  const newTodo = await response.json();
  renderTodo(newTodo);
  todoInput.value = '';
}

function editTodo(li, todo) {
  const textSpan = li.querySelector('.todo-text');
  const editInput = document.createElement('input');
  editInput.classList.add('edit-input');
  editInput.value = textSpan.textContent;
  li.replaceChild(editInput, textSpan);

  const editBtn = li.querySelector('.edit-btn');
  const saveBtn = document.createElement('button');
  saveBtn.classList.add('save-btn');
  saveBtn.textContent = 'Save';
  saveBtn.onclick = () => saveTodo(li, todo._id, editInput.value);
  li.replaceChild(saveBtn, editBtn);
}

async function saveTodo(li, id, newText) {
  if (!newText.trim()) return;

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: newText }),
  });
  const updatedTodo = await response.json();

  const editInput = li.querySelector('.edit-input');
  const textSpan = document.createElement('span');
  textSpan.classList.add('todo-text');
  textSpan.textContent = updatedTodo.text;
  li.replaceChild(textSpan, editInput);

  const saveBtn = li.querySelector('.save-btn');
  const editBtn = document.createElement('button');
  editBtn.classList.add('edit-btn');
  editBtn.textContent = 'Edit';
  editBtn.onclick = () => editTodo(li, updatedTodo);
  li.replaceChild(editBtn, saveBtn);
}

async function deleteTodo(id, li) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  li.remove();
}

// Event Listeners
todoForm.addEventListener('submit', addTodo);
window.addEventListener('load', fetchTodos);
