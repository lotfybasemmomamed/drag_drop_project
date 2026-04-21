import {} from "../interfaces/taskInterface.js";
import { state } from "./projectState.js";
export class TaskComponent {
    constructor(task, hostId) {
        this.task = task;
        this.hostId = hostId;
        this.element = document.createElement('div');
        this.render();
        this.configure();
    }
    render() {
        const hostElement = document.getElementById(this.hostId);
        this.element.className = 'task-card';
        this.element.setAttribute('draggable', 'true');
        this.element.id = this.task.id;
        this.element.innerHTML = `
            <div class="task-content">
                <p class="task-title">${this.task.title}</p>
                <p class="task-desc">${this.task.description}</p>
            </div>
            <i class="fa-solid fa-trash-can delete-icon"></i>
        `;
        hostElement.appendChild(this.element);
    }
    configure() {
        this.element.addEventListener('dragstart', (e) => {
            if (e.dataTransfer) {
                e.dataTransfer.setData('text/plain', this.task.id);
                e.dataTransfer.effectAllowed = 'move';
            }
            this.element.classList.add('dragging');
        });
        this.element.addEventListener('dragend', () => {
            this.element.classList.remove('dragging');
        });
        const deleteBtn = this.element.querySelector('.delete-icon');
        deleteBtn.addEventListener('click', () => {
            if (confirm('هل أنت متأكد من مسح هذه المهمة؟')) {
                state.deleteTask(this.task.id);
            }
        });
    }
}
//# sourceMappingURL=TaskComponent.js.map