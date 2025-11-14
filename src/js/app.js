let todos = [];

// IDs in your HTML are `todo-id` and `add-btn` (see src/index.html)
const todoInput = document.getElementById('todo-id');
const todoList = document.getElementById('todo-list');
const addButton = document.getElementById('add-btn');

// Defensive checks so we get useful console output if wiring is wrong
if (!todoInput) console.error('todo input element not found (expected id="todo-id")');
if (!addButton) console.error('add button element not found (expected id="add-btn")');
if (!todoList) console.error('todo list element not found (expected id="todo-list")');

// Wire up events: click on Add, or Enter on the input
if (addButton) {
    addButton.addEventListener('click', () => {
        console.log('Add button clicked');
        addTodo();
    });
}

if (todoInput) {
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            console.log('Enter pressed in input');
            addTodo();
        }
    });
}

function addTodo() {
    console.log('Add Todo Function Called');
    const text = (todoInput && todoInput.value) ? todoInput.value.trim() : '';
    if (text === '') {
        alert('Please enter a Todo');
        return;
    }
    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
    };
    todos.push(todo);
    if (todoInput) todoInput.value = '';
    renderTodos();
}

function renderTodos() {
    console.log('Render Todos Function Called');
    if (!todoList) return;
    todoList.innerHTML = '';
    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${escapeHtml(todo.text)}</span> <button data-id="${todo.id}">Delete</button>`;
        const btn = li.querySelector('button');
        btn.addEventListener('click', () => deleteTodo(todo.id));
        todoList.appendChild(li);
    });
}

function deleteTodo(id) {
    // use warn so it stands out in the console if logs are filtered
    console.log('Delete Todo Function Called for id', id);
    todos = todos.filter((t) => t.id !== id);
    renderTodos();
}

// small helper to avoid injecting raw HTML
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// initial render
renderTodos();