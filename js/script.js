/// Variables to store todo items
let todoList = [];

function validateInput() {
    const todoInput = document.getElementById('todo-input').value;
    const todoDateInput = document.getElementById('todo-date-input').value;

    if (todoInput === '' || todoDateInput === '') {
        alert('Please fill in both the task and due date.');
    } else {
        addToDo(todoInput, todoDateInput);
    }
}

function addToDo(todo, dueDate) {
    // Add the new todo item to the List
    const todoItem = {
        task: todo,
        dueDate: dueDate,
        completed: false
    };

    /// Push the new item to the todoList array
    todoList.push(todoItem);

    /// Re-render the todo list
    renderToDoList();
}

function deleteAllToDo() {
    //Clear the todo list array
    todoList = [];

    /// Re-render the todo list
    renderToDoList();
}

function filterToDo() {

}

function renderToDoList() {
    // Code to render the todo list on the webpage
    const todoListContainer = document.getElementById('todo-list');
    todoListContainer.innerHTML = ''; // Clear existing list

    /// Loop through todoList and create HTML elements for each item
    todoList.forEach((item) => {
        todoListContainer.innerHTML += `
            <p>${item.task} - Due: ${item.dueDate}</p>
        `;
    });
}