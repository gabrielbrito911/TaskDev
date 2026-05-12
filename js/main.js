// importanto funções do módulo DOM
import {
  obterTextoTarefa,
  limparInput,
  redenrizarTarefas,
  exibirMensagem,
} from "./dom.js";

// Importando funções do módulo Tarefas
import { validarTarefa, aducionartarefa, obterTarefas } from "./tarefas.js";

// Selicionar o formulário pa ra adicionar em evento de submit
const form = document.querySelector("#form-tarefa");

//Evento de submit para adicionar um nova tarefa
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = obterTextoTarefa();
  const resultado = validarTarefa(texto);

  if (!resultado.valida) {
    exibirMensagem(resultado.Mensagem, "error");
    return;
  }

  adicionartarefa(texto);
  redenrizarTarefas(obterTarefas());
  exibirMensagem("tarefa adicionada com sucesso!", "sucesso");
  limparInput;
});
