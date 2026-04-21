import { state } from "../store/projectState.js";
import {} from "../interfaces/taskInterface.js";
import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
import { TaskComponent } from "../store/TaskComponent.js";
export class ProjectList {
    constructor(type) {
        this.type = type;
        const containerId = `${this.type.toLowerCase()}-tasks-list`;
        this.listElement = document.getElementById(containerId);
        this.configure();
    }
    configure() {
        state.addListener((tasks) => {
            const relevantTasks = tasks.filter(task => {
                if (this.type === 'Initial')
                    return task.status === TaskStatus.Initial;
                if (this.type === 'Active')
                    return task.status === TaskStatus.Active;
                return task.status === TaskStatus.Finished;
            });
            this.renderTasks(relevantTasks);
        });
    }
    renderTasks(tasks) {
        this.listElement.innerHTML = '';
        for (const task of tasks) {
            new TaskComponent(task, this.listElement.id);
        }
    }
}
//# sourceMappingURL=projectList.js.map