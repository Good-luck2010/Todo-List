let todoForm = document.getElementById("todo-form");
let todoInput = document.getElementById("todo-input");
let todoList = document.getElementById("todo-list");
let taskCount = document.getElementById("todo-count");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
  todoList.innerHTML = "";

  if (tasks.length === 0) {
    let message = document.createElement("li");
    message.textContent = "No tasks yet. Add one above!";
    message.classList.add("empty-message");
    todoList.appendChild(message);
  }

  tasks.forEach(function (task) {
    let li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveTasks();
      displayTasks();
    });

    let span = document.createElement("span");
    span.textContent = task.text;
    span.classList.add("task-text");

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item.id !== task.id;
      });
      saveTasks();
      displayTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });

  let remainingTasks = tasks.filter(function (task) {
  return !task.completed;
}).length;

taskCount.textContent = `You have ${remainingTasks} remaining task(s).`;

}

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let taskText = todoInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  displayTasks();

  todoInput.value = "";
  todoInput.focus();
});

displayTasks();
