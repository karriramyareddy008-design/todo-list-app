let taskList = document.getElementById("taskList");

// Load tasks from localStorage
window.onload = function () {
  let savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    taskList.innerHTML = savedTasks;
  }
};

// Add Task
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskValue = taskInput.value.trim();

  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleTask(this)">${taskValue}</span>
    <button class="delete-btn" onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";

  saveData();
}

// Delete Task
function deleteTask(btn) {
  btn.parentElement.remove();
  saveData();
}

// Mark Completed
function toggleTask(task) {
  task.parentElement.classList.toggle("completed");
  saveData();
}

// Save to LocalStorage
function saveData() {
  localStorage.setItem("tasks", taskList.innerHTML);
}
