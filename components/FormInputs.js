export class FormInputs {
    constructor() {
        this.hostElement = document.getElementById('form-host');
        this.renderContent();
    }
    renderContent() {
        const formHtml = `
            <form class="form">
                <div>
                    <label for="title">Title:</label>
                    <input type="text" id="form-title" placeholder="Enter Title" />
                </div>
                <div>
                    <label for="desc">Description:</label>
                    <textarea id="form-desc" placeholder="Enter Description"></textarea>
                </div>
                <button class="form-btn" type="submit">Save Project</button>
            </form>
        `;
        this.hostElement.innerHTML = formHtml;
    }
}
//# sourceMappingURL=FormInputs.js.map