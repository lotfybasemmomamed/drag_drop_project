import {} from "../interfaces/taskInterface.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
console.log("hhhhhh");
class TaskState {
    constructor() {
        this.tasks = [];
        this.listeners = [];
        console.log("TaskState instance created");
        this.loadFromStorage();
    }
    static getInstance() {
        if (!this.instance) {
            this.instance = new TaskState();
        }
        return this.instance;
    }
    loadFromStorage() {
        const saved = localStorage.getItem("tasks");
        if (saved) {
            this.tasks = JSON.parse(saved);
        }
        else {
            this.tasks = [
                { status: TaskStatus.Initial, tasks: [] },
                { status: TaskStatus.Active, tasks: [] },
                { status: TaskStatus.Finished, tasks: [] }
            ];
            this.updateAndNotify();
        }
    }
    updateAndNotify() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
        for (const listenerFn of this.listeners) {
            listenerFn([...this.tasks]);
        }
    }
    addListener(listenerFn) {
        this.listeners.push(listenerFn);
    }
    addTask(task) {
        this.tasks[0]?.tasks.push(task);
        this.updateAndNotify();
    }
    deleteTask(taskId) {
        this.tasks.forEach(col => {
            col.tasks = col.tasks.filter(t => t.id !== taskId);
        });
        this.updateAndNotify();
    }
    moveTask(taskId, newStatus) {
        let taskToMove;
        this.tasks.forEach(col => {
            const found = col.tasks.find(t => t.id === taskId);
            if (found) {
                taskToMove = found;
                col.tasks = col.tasks.filter(t => t.id !== taskId);
            }
        });
        if (taskToMove) {
            taskToMove.status = newStatus;
            const targetCol = this.tasks.find(col => col.status === newStatus);
            targetCol?.tasks.push(taskToMove);
            this.updateAndNotify();
        }
    }
    getTasks() {
        return [...this.tasks];
    }
}
export const tasksState = TaskState.getInstance();
//# sourceMappingURL=TasksState.js.map