const apiURL = "http://127.0.0.1:8000/todos";

let idCounter = 1;

// Load todos
async function loadTodos() {
    const response = await fetch(apiURL);
    const todos = await response.json();
    console.log("Fetched:", todos);

    const list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach(todo => {
        displayTodo(todo);
    });
}

function displayTodo(todo) {
    const list = document.getElementById("todoList");

    const li = document.createElement("li");
    li.innerHTML = `
        ${todo.task}
        <div>
            <button onclick="editTodo(${todo.id}, '${todo.task}')" class="e">Edit</button>
            <button onclick="deleteTodo(${todo.id})" class="d">Delete</button>
        </div>
    `;
    list.appendChild(li);
}

// ADD
async function addTodo() {
    const input = document.getElementById("taskInput");
    const task = input.value;

    const todo = { id: idCounter++, task: task };

    await fetch(apiURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo)
    });

    console.log("Added:", todo);

    input.value = "";
    loadTodos();
}

// UPDATE
async function editTodo(id, oldTask) {
    const newTask = prompt("Edit task:", oldTask);

    const updatedTodo = { id: id, task: newTask };

    await fetch(`${apiURL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTodo)
    });

    console.log("Updated:", updatedTodo);

    loadTodos();
}

// DELETE
async function deleteTodo(id) {
    await fetch(`${apiURL}/${id}`, {
        method: "DELETE"
    });

    console.log("Deleted:", id);

    loadTodos();
}

window.onload = loadTodos;
