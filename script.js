// pega os elementos,e salva as tarefas.
const formulario = document.getElementById("formulario-tarefa");
const campoTarefa = document.getElementById("campo-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

const CHAVE_TAREFAS = "minhaListaTarefas";
const tarefasSalvas = localStorage.getItem(CHAVE_TAREFAS);
let tarefas = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

function salvarTarefas() {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

//essa parte adiciona e tbm concluir e excluir tarefas.
function adicionarTarefa(texto) {
    const novaTarefa = {
        id: Date.now(),
        texto: texto.trim(),
        concluida: false
    };

    tarefas.push(novaTarefa);
    salvarTarefas();
    renderizarTarefas();
}

function alternarTarefa(id) {
    tarefas = tarefas.map((tarefa) => {
        if (tarefa.id === id) {
            return { ...tarefa, concluida: !tarefa.concluida };
        }
        return tarefa;
    });

    salvarTarefas();
    renderizarTarefas();
}

function removerTarefa(id) {
    tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
    salvarTarefas();
    renderizarTarefas();
}

//essa parte mostra as tarefas na tela.
function renderizarTarefas() {
    listaTarefas.innerHTML = "";

    if (tarefas.length === 0) {
        const mensagem = document.createElement("li");
        mensagem.textContent = "Nenhuma tarefa cadastrada.";
        mensagem.className = "mensagem-vazia";
        listaTarefas.appendChild(mensagem);
        return;
    }

    tarefas.forEach((tarefa) => {
        const item = document.createElement("li");
        item.className = "item-tarefa";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;
        checkbox.addEventListener("change", () => alternarTarefa(tarefa.id));

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;
        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.addEventListener("click", () => removerTarefa(tarefa.id));

        item.appendChild(checkbox);
        item.appendChild(texto);
        item.appendChild(botaoExcluir);
        listaTarefas.appendChild(item);
    });
}

//essa parte que pega o que foi escrito no formulario.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const texto = campoTarefa.value.trim();
    if (texto === "") {
        return;
    }

    adicionarTarefa(texto);
    campoTarefa.value = "";
    campoTarefa.focus();
});

renderizarTarefas();