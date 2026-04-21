import { tasksState } from "../store/TasksState.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
import {} from "../interfaces/taskInterface.js";
export class TasksList {
    constructor() {
        this.currentTasks = [];
        this.hostElement = document.getElementById("tasks-list");
        tasksState.addListener((tasks) => {
            this.currentTasks = tasks;
            this.render();
        });
        this.currentTasks = tasksState.getTasks();
        this.render();
        this.configure();
        this.setupDragAndDrop();
    }
    createTaskCard(id, title, desc, status) {
        return `
      <div class="task-card" draggable="true" data-id="${id}" data-status="${status}">
        <div class="task-content">
          <p class="task-title">${title}</p>
          <p class="task-desc">${desc}</p>
        </div>
        <i class="fa-solid fa-trash-can delete-icon"></i>
      </div>
    `;
    }
    render() {
        this.hostElement.innerHTML = this.currentTasks
            .map((col) => {
            const tasksHtml = col.tasks
                .map((t) => this.createTaskCard(t.id, t.title, t.desc, col.status))
                .join("");
            return `
        <div class="board-column">
          <div class="tasks-container column-header status-${col.status.toLowerCase()}">
            <h2>${col.status}</h2>
          </div>
          <div class="tasks-list">
            ${tasksHtml}
          </div>
        </div>`;
        })
            .join("");
    }
    configure() {
        this.hostElement.addEventListener("click", (e) => {
            const target = e.target;
            if (target.classList.contains("delete-icon")) {
                const taskCard = target.closest(".task-card");
                const id = +taskCard.dataset.id;
                if (confirm("Are you sure?")) {
                    tasksState.deleteTask(id);
                }
            }
        });
    }
    setupDragAndDrop() {
        this.hostElement.addEventListener("dragstart", (e) => {
            const target = e.target;
            if (target.classList.contains("task-card")) {
                e.dataTransfer?.setData("id", target.dataset.id);
                target.style.opacity = "0.4";
            }
        });
        this.hostElement.addEventListener("dragover", (e) => e.preventDefault());
        this.hostElement.addEventListener("drop", (e) => {
            e.preventDefault();
            const taskId = +e.dataTransfer?.getData("id");
            const targetColumn = e.target.closest(".board-column");
            const newStatus = targetColumn?.querySelector("h2")?.innerText.trim();
            if (newStatus) {
                tasksState.moveTask(taskId, newStatus);
            }
        });
    }
}
//# sourceMappingURL=TasksList.js.map