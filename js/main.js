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

  adicionartarefaNaLista(texto);
  limparInput;
});
