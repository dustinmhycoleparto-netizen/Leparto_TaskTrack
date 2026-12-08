// ================================
// HCDC TASKTRACK
// Student Academic Task Manager
// ================================

// 1. SELECT HTML ELEMENTS

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskSubject = document.getElementById("taskSubject");
const taskType = document.getElementById("taskType");
const taskList = document.getElementById("taskList");

const totalTasksDisplay = document.getElementById("totalTasks");
const pendingTasksDisplay = document.getElementById("pendingTasks");
const completedTasksDisplay = document.getElementById("completedTasks");
const taskCountDisplay = document.getElementById("taskCount");

const filterButtons = document.querySelectorAll(".filter-button");


// 2. TASK ARRAY WITH SAMPLE HCDC ACTIVITIES

let tasks = [
    {
        id: 1,
        title: "JavaScript Activity 1",
        subject: "Web Development",
        type: "Laboratory Activity",
        completed: false
    },
    {
        id: 2,
        title: "Canteen System Proposal",
        subject: "Programming",
        type: "Project",
        completed: false
    },
    {
        id: 3,
        title: "HTML Profile Webpage",
        subject: "Web Development",
        type: "Assignment",
        completed: true
    }
];


// 3. CURRENT FILTER

let currentFilter = "all";


// 4. DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    // Filter tasks based on selected category
    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return task.completed === false;
        }

        if (currentFilter === "completed") {
            return task.completed === true;
        }

        return true;

    });

    // Display empty message if no tasks match
    if (filteredTasks.length === 0) {

        let message = "No academic tasks have been added yet.";
        let heading = "No Tasks Yet";

        if (currentFilter === "pending") {
            heading = "No Pending Tasks";
            message = "You're all caught up with your pending requirements!";
        }

        if (currentFilter === "completed") {
            heading = "No Completed Tasks";
            message = "Completed tasks will appear here.";
        }

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📝</div>
                <h3>${heading}</h3>
                <p>${message}</p>
            </div>
        `;

        return;
    }

    // Loop through filtered tasks
    filteredTasks.forEach(function(task) {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";

        if (task.completed) {
            taskCard.classList.add("completed");
        }

        const statusClass = task.completed
            ? "completed"
            : "pending";

        const statusText = task.completed
            ? "Completed"
            : "Pending";

        const buttonText = task.completed
            ? "Mark Pending"
            : "Complete";

        taskCard.innerHTML = `
            <div class="task-info">

                <input
                    type="checkbox"
                    class="task-check"
                    data-action="toggle"
                    data-id="${task.id}"
                    aria-label="Mark ${task.title} as completed"
                    ${task.completed ? "checked" : ""}
                >

                <div class="task-details">

                    <h3>${escapeHTML(task.title)}</h3>

                    <p>${escapeHTML(task.subject)}</p>

                    <div class="task-tags">

                        <span class="type-tag">
                            ${escapeHTML(task.type)}
                        </span>

                        <span class="status-tag ${statusClass}">
                            ${statusText}
                        </span>

                    </div>

                </div>

            </div>

            <div class="task-actions">

                <button
                    class="complete-button"
                    data-action="toggle"
                    data-id="${task.id}"
                >
                    ${buttonText}
                </button>

                <button
                    class="delete-button"
                    data-action="delete"
                    data-id="${task.id}"
                >
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(taskCard);

    });

}


// 5. ADD NEW TASK

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const subject = taskSubject.value.trim();
    const type = taskType.value;

    // Prevent incomplete task entries
    if (title === "" || subject === "" || type === "") {
        alert("Please complete all task fields.");
        return;
    }

    // Create a new task object
    const newTask = {
        id: Date.now(),
        title: title,
        subject: subject,
        type: type,
        completed: false
    };

    // Add task to the array
    tasks.push(newTask);

    // Reset form
    taskForm.reset();

    // Return to All Tasks after adding
    currentFilter = "all";
    updateActiveFilter();

    // Refresh webpage content
    updateApplication();

});


// 6. COMPLETE OR DELETE TASKS

taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const taskId = Number(button.dataset.id);

    if (action === "toggle") {

        tasks = tasks.map(function(task) {

            if (task.id === taskId) {
                return {
                    ...task,
                    completed: !task.completed
                };
            }

            return task;

        });

    }

    if (action === "delete") {

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) {
            return;
        }

        tasks = tasks.filter(function(task) {
            return task.id !== taskId;
        });

    }

    updateApplication();

});


// 7. CHECKBOX COMPLETION

taskList.addEventListener("change", function(event) {

    if (event.target.dataset.action !== "toggle") {
        return;
    }

    const taskId = Number(event.target.dataset.id);

    tasks = tasks.map(function(task) {

        if (task.id === taskId) {
            return {
                ...task,
                completed: event.target.checked
            };
        }

        return task;

    });

    updateApplication();

});


// 8. UPDATE DASHBOARD

function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalTasksDisplay.textContent = total;
    pendingTasksDisplay.textContent = pending;
    completedTasksDisplay.textContent = completed;

    taskCountDisplay.textContent =
        total + (total === 1 ? " task" : " tasks");

}


// 9. FILTER TASKS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        updateActiveFilter();

        displayTasks();

    });

});


// 10. UPDATE ACTIVE FILTER BUTTON

function updateActiveFilter() {

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === currentFilter) {
            button.classList.add("active");
        }

    });

}


// 11. ESCAPE HTML INPUT

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// 12. UPDATE THE APPLICATION

function updateApplication() {

    updateDashboard();
    displayTasks();

}


// 13. INITIALIZE APPLICATION

updateApplication();