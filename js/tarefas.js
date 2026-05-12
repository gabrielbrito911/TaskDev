// este módulo é reponsavel por validar tarefa
//
let tarefas = [];

//Função para adicionar  uma nova tarefa
export function adicionarTarefa(texto) {
  const tarefa = {
    id: Date.now(),
    texto: texto,
    concluida: false,
  };

  tarefas: push(tarefa);
  return tarefa;
}

export function validarTarefa(texto) {
  if (texto.trim() === "") {
    return {
      valida: false,
      mensagem: "A tarefa não pode estar vazia.",
    };
  }

  if (texto.length < 3) {
    return {
      valida: false,
      mensagema: "A tarefa deve ter ao menos 3 caracteres.",
    };
  }

  return {
    valida: true,
  };
}

export function obterTarefas() {
  return tarefas;
}
