class Tarefa {
    titulo: string;
    descricao: string;
    dataCriacao: Date;
    concluida: boolean;

    constructor(titulo: string, descricao: string){
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }
}

class App {
    tarefas: Tarefa[];
    form: HTMLFormElement;
    inputTitulo: HTMLInputElement;
    inputDescricao: HTMLTextAreaElement;
    listaTarefas: HTMLDivElement;

    constructor(){
        this.tarefas = [];

        this.form = document.getElementById("form-tarefa") as HTMLFormElement;
        this.inputTitulo = document.getElementById("titulo") as HTMLInputElement;
        this.inputDescricao = document.getElementById("descricao") as HTMLTextAreaElement;
        this.listaTarefas = document.getElementById("lista-tarefas") as HTMLDivElement;

        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            this.adicionarTarefa();
        });
}


adicionarTarefa(): void {
    const titulo = this.inputTitulo.value.trim();
    const descricao = this.inputDescricao.value.trim();

    if (titulo ==="") {
        alert("Digite o título da tarefa");
        return;
    }

    const novaTarefa = new Tarefa(titulo, descricao);

    this.tarefas.push(novaTarefa);

    this.inputTitulo.value = "";
    this.inputDescricao.value = "";

    this.renderizarTarefas();
}

renderizarTarefas(): void {
    this.listaTarefas.innerHTML = "";

    this.tarefas.forEach((tarefa, index) => {
        const card = document.createElement("article");
        card.classList.add("tarefa-card");

        if (tarefa.concluida){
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
        labelStatus.textContent = tarefa.concluida ? "Concluída":"Pendente";
        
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