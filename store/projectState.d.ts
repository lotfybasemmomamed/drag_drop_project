import { type Task } from "../interfaces/taskInterface.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
type Listener = (tasks: Task[]) => void;
export declare class ProjectState {
    private tasks;
    private listeners;
    private static instance;
    private constructor();
    static getInstance(): ProjectState;
    addListener(listenerFn: Listener): void;
    addTask(title: string, desc: string): void;
    deleteTask(taskId: string): void;
    moveTask(taskId: string, newStatus: TaskStatus): void;
    private updateListeners;
}
export declare const state: ProjectState;
export {};
//# sourceMappingURL=projectState.d.ts.map