class Tarefa {
    constructor(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }
}
class App {
    constructor() {
        this.tarefas = [];
        this.form = document.getElementById("form-tarefa");
        this.inputTitulo = document.getElementById("titulo");
        this.inputDescricao = document.getElementById("descricao");
        this.listaTarefas = document.getElementById("lista-tarefas");
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            this.adicionarTarefa();
        });
    }
    adicionarTarefa() {
        const titulo = this.inputTitulo.value.trim();
        const descricao = this.inputDescricao.value.trim();
        if (titulo === "") {
            alert("Digite o título da tarefa");
            return;
        }
        const novaTarefa = new Tarefa(titulo, descricao);
        this.tarefas.push(novaTarefa);
        this.inputTitulo.value = "";
        this.inputDescricao.value = "";
        this.renderizarTarefas();
    }
    renderizarTarefas() {
        this.listaTarefas.innerHTML = "";
        this.tarefas.forEach((tarefa, index) => {
            const card = document.createElement("article");
            card.classList.add("tarefa-card");
            if (tarefa.concluida) {
                card.classList.add("concluida");
            }
            const titulo = document.createElement("h3");
            titulo.textContent = tarefa.titulo;
            const descricao = document.createElement("p");
            descricao.textContent = tarefa.descricao || "Sem descrição";
            const data = document.createElement("p");
            data.classList.add("tarefa-data");
            data.textContent = `Criada em: ${tarefa.dataCriacao.toLocaleString("pt-BR")}`;
            const status = document.createElement("div");
            status.classList.add("tarefa-status");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = tarefa.concluida;
            checkbox.addEventListener("change", () => {
                tarefa.concluida = checkbox.checked;
                this.renderizarTarefas();
            });
            const labelStatus = document.createElement("span");
            labelStatus.textContent = tarefa.concluida ? "Concluída" : "Pendente";
            status.appendChild(checkbox);
            status.appendChild(labelStatus);
            card.appendChild(titulo);
            card.appendChild(descricao);
            card.appendChild(data);
            card.appendChild(status);
            this.listaTarefas.appendChild(card);
        });
    }
}
new App();
export {};
//# sourceMappingURL=app.js.map