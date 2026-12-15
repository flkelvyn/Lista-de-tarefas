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