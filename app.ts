
import type { Task, TaskStatus } from "./model.js";

import {
    addTask,
    advanceTask,
    deleteTask,
    filterByStatus
} from "./model.js";

let tasks: Task[] = [];
let currentFilter: TaskStatus | "all" = "all";

const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;

const filterButtons = document.querySelectorAll(
    "[data-filter]"
) as NodeListOf<HTMLButtonElement>;

function renderTasks(): void {
    taskList.innerHTML = "";

    const visibleTasks = currentFilter === "all"
        ? tasks
        : filterByStatus(tasks, currentFilter);

    visibleTasks.forEach(task => {
        const li = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.title;

        const status = document.createElement("span");
        status.textContent = task.status;
        status.className = "status";

        const advanceBtn = document.createElement("button");
        advanceBtn.textContent = task.status === "todo"
            ? "Start"
            : task.status === "in-progress"
            ? "Complete"
            : "Completed";

        advanceBtn.addEventListener("click", () => {
            tasks = advanceTask(tasks, task.id);
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks = deleteTask(tasks, task.id);
            renderTasks();
        });

        li.append(title, status, advanceBtn, deleteBtn);
        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    tasks = addTask(tasks, title);
    taskInput.value = "";
    renderTasks();
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        if (
            filter === "all" ||
            filter === "todo" ||
            filter === "in-progress" ||
            filter === "done"
        ) {
            currentFilter = filter;
            renderTasks();
        }
    });
});

renderTasks();
