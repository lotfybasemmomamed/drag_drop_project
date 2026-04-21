import { type TasksListType, type Task } from "../interfaces/taskInterface.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
type Listener = (items: TasksListType) => void;
declare class TaskState {
    private tasks;
    private listeners;
    private static instance;
    private constructor();
    static getInstance(): TaskState;
    private loadFromStorage;
    private updateAndNotify;
    addListener(listenerFn: Listener): void;
    addTask(task: Task): void;
    deleteTask(taskId: number): void;
    moveTask(taskId: number, newStatus: TaskStatus): void;
    getTasks(): import("../interfaces/taskInterface.js").Column[];
}
export declare const tasksState: TaskState;
export {};
//# sourceMappingURL=TasksState.d.ts.map