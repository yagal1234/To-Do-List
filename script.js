// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");

// Application state
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        li.dataset.id = task.id;

        li.innerHTML = `
            <div class="task-item ${task.completed ? "completed" : ""}">
                <input
                    type="checkbox"
                    class="toggle-task"
                    ${task.completed ? "checked" : ""}
                >

                <span class="task-text">${task.text}</span>

                <div class="task-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
    saveTasks();
}

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();
}

// Update counter
function updateTaskCount() {
    const remainingTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent =
        `${remainingTasks} task${remainingTasks !== 1 ? "s" : ""} remaining`;
}

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

// Toggle completed
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    renderTasks();
}

// Edit task
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const updatedText = prompt("Edit task:", task.text);

    if (updatedText === null) return;

    const trimmedText = updatedText.trim();

    if (trimmedText === "") return;

    task.text = trimmedText;

    renderTasks();
}

// Add button click
addTaskBtn.addEventListener("click", addTask);

// Press Enter to add
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation
taskList.addEventListener("click", function (event) {
    const li = event.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.classList.contains("delete-btn")) {
        deleteTask(id);
    }

    if (event.target.classList.contains("edit-btn")) {
        editTask(id);
    }

    if (event.target.classList.contains("toggle-task")) {
        toggleTask(id);
    }
});

// Filter buttons
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks();
    });
});

// Initial render
renderTasks();