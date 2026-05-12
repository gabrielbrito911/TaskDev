import {
  obterTextoTarefa,
  limparInput,
  adicionartarefaNaLista,
  exibirMensagem,
} from "./dom.js";

import { validarTarefa } from "./tarefas.js";

const form = document.querySelector("#form-tarefa");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = obterTextoTarefa();
  const resultado = validarTarefa(texto);

  if (!resultado.valida) {
    exibirMensagem(resultado.Mensagem, "error");
    return;
  }

  adicionartarefaNaLista(texto);
  exibirMensagem("tarefa adicionada com sucesso!", "sucesso");
  limparInput;
});
