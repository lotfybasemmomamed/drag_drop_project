export class TasksFilter {
    constructor() {
        this.filterItems = ["All", "Initial", "Active", "Finished"];
        this.activeFilter = "all";
        this.hostElement = document.getElementById("filter-host");
        this.render();
        this.configure();
    }
    render() {
        const filterContent = this.filterItems
            .map((item) => {
            return `<span class="filter-item ${item.toLowerCase() === this.activeFilter ? "active" : ""}">${item}</span>`;
        })
            .join("");
        this.hostElement.innerHTML = `
      <div class="filter-container">
        ${filterContent}
      </div>
    `;
    }
    configure() {
        this.hostElement.addEventListener("click", (e) => {
            const target = e.target;
            if (target.classList.contains("filter-item")) {
                this.activeFilter = target.innerText.trim().toLowerCase();
                this.render();
                this.handleColumnsVisibility();
            }
        });
    }
    handleColumnsVisibility() {
        const allColumns = document.querySelectorAll(".board-column");
        allColumns.forEach((col) => {
            const colStatus = col.querySelector("h2")?.innerText.trim();
            if (this.activeFilter === "all") {
                col.classList.remove("hidden");
            }
            else if (colStatus === this.activeFilter) {
                col.classList.remove("hidden");
            }
            else {
                col.classList.add("hidden");
            }
        });
    }
}
//# sourceMappingURL=TasksFilter.js.map