//dom.js
export function obterTextoTarefa() {
  return document.querySelector("#input-tarefa").value;
}

export function limparInput() {
  document.querySelector("#input-tarefa").value = "";
}

// Funçao para  renderizar a lista de tarefa no DOM
export function renderizarTarefas(tarefas) {
  const lista = document.querySelector("#lista-tarefas");
  lista.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.style.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.style.textDecoration = "line-through";
    }

    lista.appendChild(li);
  });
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
