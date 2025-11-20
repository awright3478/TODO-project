let todoLists = loadTodoLists();

const listNameInput = document.getElementById('list-name-input');
const createListButton = document.getElementById('create-list-button');
const todoListsContainer = document.getElementById('todo-lists');

if (!listNameInput) console.error('List name input element not found (expected id="list-name-input")');
if (!createListButton) console.error('Create list button element not found (expected id="create-list-button")');
if (!todoListsContainer) console.error('Todo lists container element not found (expected id="todo-lists")');

if (createListButton) {
    createListButton.addEventListener('click',()=>{
        console.log('Create List button Clicked');
        createTodoList();
    });
}
if (listNameInput){
    listNameInput.addEventListener('keypress',(e)=>{
        if (e.key === 'Enter') {
            console.log('Enter pressed in list name input');
            createTodoList();
        }
    })
}
/**
 * Creates a new TODO list and saves it to localStorage
 * Validates input, generates unique ID, and re-renders the list display
 */
function createTodoList() {
    console.log('Create Todo List Function Called');
    const text = (listNameInput && listNameInput.value) ? listNameInput.value.trim() : '';
    if (text === '') {
        alert('Please enter a List Name');
        return;
    }
    const todoList = {
        id: Date.now(),
        name: text,
        todos: [],
        completed: false,
    };
    todoLists.push(todoList);
    saveTodoLists(todoLists);
    if (listNameInput) listNameInput.value = '';
    renderTodoLists();
}
/**
 * Renders all TODO lists to the DOM
 * Creates clickable list items with delete buttons for each list
 */
function renderTodoLists() {
    console.log('Render Todo Lists Function Called');
    if (!todoLists) return;
    todoLists.innerHTML = '';
    todoLists.forEach((list)=>{
        const li = document.createElement('li');
        li.style.cursor='pointer';
        const span = document.createElement('span');
        span.textContent = list.name;
        span.addEventListener('click',()=>{
            localStorage.setItem('selectedTodoListId',list.id);
            window.location.href='list.html';
        })
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.setAttribute('data-id',list.id);
        deleteBtn.addEventListener('click', (e)=>{
            e.stopPropagation();
            deleteTodoList(list.id);
        })
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoListsContainer.appendChild(li);
    })
}
/**
 * Deletes a TODO list by ID and updates localStorage
 * @param {number} id - The unique ID of the list to delete
 */
function deleteTodoList(id) {
    console.log('Delete Todo List Function called for id', id);
    todoLists = todoLists.filter((l) => l.id != id);
    saveTodoLists(todoLists);
    renderTodoLists();
}

/**
 * Escapes HTML special characters to prevent XSS attacks
 * Converts &, <, >, ", ' to their HTML entity equivalents
 * @param {string} str - The string to escape
 * @returns {string} The escaped string safe for HTML insertion
 */
function escapeHTML(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
renderTodoLists();