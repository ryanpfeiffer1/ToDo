let todoForm = document.querySelector('#todoForm');
let todoList = document.querySelector('#todoList');
todoForm.addEventListener("submit", function(e) {
    alert("button submitted");
    e.preventDefault();
    let newTodo = document.createElement('li');
    newTodo.textContent = "AP Seminar Homework";
    todoList.appendChild(newTodo);
});