import { TaskStatus } from "./TaskStatusEnum.js";
export interface Task {
    id: number;
    title: string;
    desc: string;
    status: TaskStatus;
}
export interface Column {
    status: TaskStatus;
    tasks: Task[];
}
export type TasksListType = Column[];
//# sourceMappingURL=taskInterface.d.ts.map