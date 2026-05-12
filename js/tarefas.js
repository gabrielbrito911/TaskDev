// este módulo é reponsavel por validar tarefa
//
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
    mensagem: "Tarefa válida.",
  };
}
