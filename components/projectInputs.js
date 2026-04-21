import { state } from '../store/projectState.js';
import { DragDropLogic } from '../logic/dragDrop.js';
export class ProjectInput {
    constructor() {
        this.formEl = document.querySelector('.form');
        this.titleEl = document.querySelector('#title');
        this.descEl = document.querySelector('#desc');
        this.configure();
    }
    configure() {
        this.formEl.addEventListener('submit', (e) => {
            e.preventDefault();
            state.addTask(this.titleEl.value, this.descEl.value);
            this.formEl.reset();
        });
    }
}
new ProjectInput();
new DragDropLogic();
//# sourceMappingURL=projectInputs.js.map