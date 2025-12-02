let todoForm = document.querySelector('#todoForm');
let todoList = document.querySelector('#todoList');
let inputText  = document.querySelector('#todoText');
todoForm.addEventListener("submit", function(e) {
    alert("button submitted");
    e.preventDefault();
    let newTodo = document.createElement('li');
    if (inputText.value != "") {
        let text = inputText.value;
    }
    else {
        alert("Empty ToDo not allowed!")
    }
    newTodo.textContent = text;
    todoList.appendChild(newTodo); 
});