// pegar os elementos e preparar o salvamento das tarefas.
const formulario = document.getElementById("formulario-tarefa");
const campoTarefa = document.getElementById("campo-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

const CHAVE_TAREFAS = "minhaListaTarefas";
const tarefasSalvas = localStorage.getItem(CHAVE_TAREFAS);
let tarefas = tarefasSalvas ? JSON.parse(tarefasSalvas) : [];

function salvarTarefas() {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}