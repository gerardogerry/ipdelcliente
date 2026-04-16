export class UI {
    constructor(container) {
        this.container = container;
    }

    render(data) {
        this.container.innerHTML = "";

        data.forEach(item => {
            this.container.innerHTML += `
                <div class="col-md-4">
                    <div class="card p-4 text-center">
                        <div class="icon">${item.icon}</div>
                        <h5 class="fw-bold">${item.label}</h5>
                        <p>${item.value}</p>
                    </div>
                </div>
            `;
        });
    }
}