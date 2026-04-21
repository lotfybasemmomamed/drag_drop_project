import { state } from "../store/projectState.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
export class DragDropLogic {
    constructor() {
        this.init();
    }
    init() {
        const columns = document.querySelectorAll('.board-column');
        columns.forEach(column => {
            column.addEventListener('dragover', this.dragOverHandler.bind(this));
            column.addEventListener('dragleave', this.dragLeaveHandler.bind(this));
            column.addEventListener('drop', this.dropHandler.bind(this));
        });
    }
    dragOverHandler(e) {
        if (e.dataTransfer && e.dataTransfer.types[0] === 'text/plain') {
            e.preventDefault();
            const targetColumn = e.currentTarget;
            targetColumn.classList.add('droppable');
        }
    }
    dragLeaveHandler(e) {
        const targetColumn = e.currentTarget;
        targetColumn.classList.remove('droppable');
    }
    dropHandler(e) {
        e.preventDefault();
        const targetColumn = e.currentTarget;
        targetColumn.classList.remove('droppable');
        const taskId = e.dataTransfer.getData('text/plain');
        const newStatus = +targetColumn.getAttribute('data-status');
        state.moveTask(taskId, newStatus);
    }
}
//# sourceMappingURL=dragDrop.js.map