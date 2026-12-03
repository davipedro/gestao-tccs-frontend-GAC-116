// Campos de formulário do Bootstrap, com mensagem de erro logo abaixo.

export function criarEntrada(id, tipo = 'text', tamanhoMaximo) {
  const entrada = document.createElement('input');
  entrada.type = tipo;
  entrada.id = id;
  entrada.className = 'form-control';
  if (tamanhoMaximo) {
    entrada.maxLength = tamanhoMaximo;
  }
  return entrada;
}

export function criarAreaDeTexto(id, linhas = 4) {
  const area = document.createElement('textarea');
  area.id = id;
  area.className = 'form-control';
  area.rows = linhas;
  return area;
}

// opcoes: [{ valor: 3, texto: 'Ana Paula (DCC)' }]
export function criarSelect(id, opcoes, textoInicial = 'Selecione...') {
  const select = document.createElement('select');
  select.id = id;
  select.className = 'form-select';

  const inicial = document.createElement('option');
  inicial.value = '';
  inicial.textContent = textoInicial;
  select.append(inicial);

  for (const opcao of opcoes) {
    const item = document.createElement('option');
    item.value = opcao.valor;
    item.textContent = opcao.texto;
    select.append(item);
  }
  return select;
}

export function criarCampoDeArquivo(id, aceita) {
  const campo = criarEntrada(id, 'file');
  campo.accept = aceita;
  return campo;
}

// Junta rótulo, controle e mensagem de erro.
// Devolve { grupo, mostrarErro(texto), limparErro() }.
export function criarCampo(rotulo, controle, obrigatorio = false) {
  const grupo = document.createElement('div');

  const etiqueta = document.createElement('label');
  etiqueta.className = 'form-label';
  etiqueta.htmlFor = controle.id;
  etiqueta.textContent = obrigatorio ? `${rotulo} *` : rotulo;

  const mensagem = document.createElement('div');
  mensagem.className = 'invalid-feedback';

  grupo.append(etiqueta, controle, mensagem);

  return {
    grupo,
    mostrarErro(texto) {
      controle.classList.add('is-invalid');
      mensagem.textContent = texto;
    },
    limparErro() {
      controle.classList.remove('is-invalid');
      mensagem.textContent = '';
    },
  };
}
