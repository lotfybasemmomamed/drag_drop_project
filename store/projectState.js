import {} from "../interfaces/taskInterface.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
export class ProjectState {
    constructor() {
        this.tasks = [];
        this.listeners = [];
    }
    static getInstance() {
        if (this.instance)
            return this.instance;
        this.instance = new ProjectState();
        return this.instance;
    }
    addListener(listenerFn) {
        this.listeners.push(listenerFn);
    }
    addTask(title, desc) {
        const newTask = {
            id: Math.random().toString(),
            title,
            description: desc,
            status: TaskStatus.Initial
        };
        this.tasks.push(newTask);
        this.updateListeners();
    }
    deleteTask(taskId) {
        this.tasks = this.tasks.filter(t => t.id !== taskId);
        this.updateListeners();
    }
    moveTask(taskId, newStatus) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task && task.status !== newStatus) {
            task.status = newStatus;
            this.updateListeners();
        }
    }
    updateListeners() {
        for (const listenerFn of this.listeners) {
            listenerFn([...this.tasks]);
        }
    }
}
export const state = ProjectState.getInstance();
//# sourceMappingURL=projectState.js.map