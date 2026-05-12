//dom.js
export function obterTextoTarefa() {
  const input = document.querySelector("#input-tarefa");
  return input.value;
}

export function limparInput() {
  document.querySelector("#input-tarefa").value = "";
}

export function adicionartarefaNaLista(texto) {
  const lista = document.querySelector("#lista-tarefas");

  const li = document.createElement("li");
  li.textContent = texto;

  lista.appendChild(li);
}

// Função para exibir mensagens de validação ou para usuário
export function exibirMensagem(mensagem, tipo) {
  let msg = document.querySelector("#mensagem");

  if (!msg) {
    msg = document.createElement("p");
    msg.id = "mensagem";
    document.body.insertBefore(msg, document.querySelector("#lista-tarefas"));
  }

  msg.textContent = mensagem;
  msg.style.color = tipo === "error" ? "red" : "green";
}
