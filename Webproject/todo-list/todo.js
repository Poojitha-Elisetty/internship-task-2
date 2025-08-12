const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage when page loads
window.onload = function () {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach((task) => addTaskToDOM(task));
};

// Add Task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  addTaskToDOM(taskText);
  saveTask(taskText);
  taskInput.value = "";
}

// Save to localStorage
function saveTask(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Remove from localStorage
function removeTask(button) {
  const taskItem = button.parentElement;
  const taskText = taskItem.textContent.replace("X", "").trim();
  taskItem.remove();

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const updatedTasks = tasks.filter((t) => t !== taskText);
  localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}

// DOM Helper
function addTaskToDOM(taskText) {
  const li = document.createElement("li");
  li.innerHTML = `${taskText} <button onclick="removeTask(this)">X</button>`;
  taskList.appendChild(li);
}