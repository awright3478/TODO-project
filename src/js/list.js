let currentListId = localStorage.getItem('selectedTodoListId');
const currentList = getTodoListById(Number(currentListId));
let todos = currentList ? currentList.todos : [];


if (!currentListId) {
    alert('No list selected!');
    window.location.href = 'index.html';
}

const pageTitle = document.querySelector('h1');
if (pageTitle) {
    pageTitle.textContent = currentList ? currentList.name : 'Todo List';
}
// IDs in your HTML are `todo-id` and `add-btn` (see src/index.html)
const todoInput = document.getElementById('todo-id');
const todoList = document.getElementById('todo-list');
const addButton = document.getElementById('add-btn');
const backButton = document.getElementById('back-btn');

// Defensive checks so we get useful console output if wiring is wrong
if (!todoInput) console.error('todo input element not found (expected id="todo-id")');
if (!addButton) console.error('add button element not found (expected id="add-btn")');
if (!todoList) console.error('todo list element not found (expected id="todo-list")');


if (backButton) {
    backButton.addEventListener('click', () => {
        window.location.href = 'index.html';
    })
}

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
/**
 * Adds a new TODO item to the current list
 * Validates input, creates todo object with unique ID, saves to localStorage, and re-renders
 */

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
    currentListId.todos = todos;
    updateTodoList(currentListId, currentList)
    if (todoInput) todoInput.value = '';
    renderTodos();
}

/**
 * Renders all TODO items in the current list to the DOM
 * Creates list items with delete buttons for each todo
 */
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

/**
 * Deletes a TODO item by ID from the current list and updates localStorage
 * @param {number} id - The unique ID of the todo item to delete
 */

function deleteTodo(id) {
    console.log('Delete Todo Function Called for id', id);
    todos = todos.filter((t) => t.id !== id);
    currentList.todos = todos;
    updateTodoList(currentListId, currentList)
    renderTodos();
}

/**
 * Escapes HTML special characters to prevent XSS attacks
 * Converts &, <, >, ", ' to their HTML entity equivalents
 * @param {string} str - The string to escape
 * @returns {string} The escaped string safe for HTML insertion
 */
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