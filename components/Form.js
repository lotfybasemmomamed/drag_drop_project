import { TaskStatus } from "../interfaces/TaskStatusEnum.js";
import { tasksState } from "../store/TasksState.js";
export class Form {
    constructor() {
        this.hostElement = document.getElementById("form-host");
        this.render();
        this.formElement = this.hostElement.querySelector("form");
        this.titleInput = document.getElementById("form-title");
        this.textAreaInput = document.getElementById("form-desc");
        this.configure();
    }
    render() {
        const formHtml = `
            <form class="form">
                <div>
                    <label for="form-title">Title:</label>
                    <input type="text" id="form-title" placeholder="Enter Title" required />
                </div>
                <div>
                    <label for="form-desc">Description:</label>
                    <textarea id="form-desc" placeholder="Enter Description" required></textarea>
                </div>
                <button class="form-btn" type="submit">Save Project</button>
            </form>
        `;
        this.hostElement.innerHTML = formHtml;
    }
    gatherInput() {
        const title = this.titleInput.value;
        const desc = this.textAreaInput.value;
        if (title.trim().length === 0 || desc.trim().length === 0) {
            alert("Please enter valid input!");
            return;
        }
        return [title, desc];
    }
    clearInputs() {
        this.titleInput.value = "";
        this.textAreaInput.value = "";
    }
    submitHandler(e) {
        e.preventDefault();
        const userInput = this.gatherInput();
        if (Array.isArray(userInput)) {
            const [title, desc] = userInput;
            const newTask = {
                id: Math.random(),
                title: title,
                desc: desc,
                status: TaskStatus.Initial,
            };
            tasksState.addTask(newTask);
            console.log("addddddddddddddd");
            this.clearInputs();
        }
    }
    configure() {
        this.formElement.addEventListener("submit", this.submitHandler.bind(this));
    }
}
//# sourceMappingURL=Form.js.map