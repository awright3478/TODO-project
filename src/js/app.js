let todos = [];
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const addButton = document.getElementById('add-button');

addButton.addEventListener('click', (addTodo) => {
    todoInput.addEventListener('keypress',(e)=> {
        if (e.key == 'Enter') addTodo();
    })
});
function addTodo(){
    const text = todoInput.value.trim();
    if (text == '') {
        alert('Please enter a Todo');
        return;
    }
    const todo = {
        id: Date.now(),
        text: text,
        completed : false,
    }
    todos.push(todo);
    todoInput.value = ' ';
    renderTodos();
}
function renderTodos() {
    todoList.innerHTML= '';
    todos.forEach((todos)=>{
        const Li = document.createElement('li');
        Li.innerHTML = 
        Li.innerHTML = `<span>${todos.text}</span>
        <button onclick="deleteTodo(${todos.id})">Delete</button>`;
        todoList.appendChild(Li);
    });
}
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}
renderTodos();