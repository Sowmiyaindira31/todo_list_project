const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const filter = document.getElementById("filter");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("theme") === "dark";

if (darkMode) document.body.classList.add("dark");

function addTask() {
  const taskText = input.value.trim();
  if (!taskText) return alert("Please enter a task!");
  tasks.push({ text: taskText, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function renderTasks() {
  list.innerHTML = "";
  let filteredTasks = tasks;

  if (filter.value === "completed") filteredTasks = tasks.filter(t => t.completed);
  else if (filter.value === "pending") filteredTasks = tasks.filter(t => !t.completed);

  if (filteredTasks.length === 0) {
    list.innerHTML = "<p style='text-align:center; opacity:0.6;'>No tasks found!</p>";
    return;
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${task.text}</span>
      <div class="actions">
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;
    list.appendChild(li);
  });
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newTask = prompt("Edit your task:", tasks[index].text);
  if (newTask !== null && newTask.trim() !== "") {
    tasks[index].text = newTask.trim();
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

function filterTasks() {
  renderTasks();
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  darkMode = document.body.classList.contains("dark");
  localStorage.setItem("theme", darkMode ? "dark" : "light");
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();
