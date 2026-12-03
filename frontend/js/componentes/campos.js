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

// Compara textos sem diferenciar maiúsculas nem acentos ("andre" encontra "André").
function simplificar(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// Campo de lista longa, com a busca dentro da própria lista (dropdown do Bootstrap).
// O <select> continua no formulário, escondido, guardando o valor escolhido.
// Devolve o mesmo de criarCampo, mais:
//   foco         elemento que recebe o foco quando há erro
//   atualizar()  mostra no botão o valor atual do select (usar depois de form.reset())
export function criarCampoComBusca(rotulo, select, obrigatorio = false) {
  const campo = criarCampo(rotulo, select, obrigatorio);
  const [inicial, ...opcoes] = select.options;

  const caixa = document.createElement('div');
  caixa.className = 'dropdown';

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.id = `${select.id}-botao`;
  botao.className = 'form-select text-start text-truncate';
  botao.setAttribute('data-bs-toggle', 'dropdown');
  botao.setAttribute('aria-expanded', 'false');

  // o rótulo passa a apontar para o botão, que é o que aparece na tela
  const etiqueta = campo.grupo.querySelector('label');
  etiqueta.id = `${select.id}-rotulo`;
  etiqueta.htmlFor = botao.id;
  botao.setAttribute('aria-labelledby', `${etiqueta.id} ${botao.id}`);

  const menu = document.createElement('div');
  menu.className = 'dropdown-menu w-100 p-2';

  const busca = document.createElement('input');
  busca.type = 'search';
  busca.className = 'form-control mb-2';
  busca.placeholder = 'Digite para buscar...';
  busca.autocomplete = 'off';
  busca.setAttribute('aria-label', `Buscar em ${rotulo}`);

  const lista = document.createElement('div');
  lista.className = 'overflow-auto';
  lista.style.maxHeight = '15rem';

  menu.append(busca, lista);
  caixa.append(botao, menu);
  select.classList.add('d-none');
  campo.grupo.insertBefore(caixa, select);

  function atualizar() {
    botao.textContent = select.selectedOptions[0].textContent;
  }

  function criarItem(opcao) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'dropdown-item text-wrap';
    item.textContent = opcao.textContent;
    if (opcao.value === select.value) {
      item.classList.add('active');
      item.setAttribute('aria-current', 'true');
    }
    item.addEventListener('click', () => {
      select.value = opcao.value;
      atualizar();
      botao.focus();
    });
    return item;
  }

  // Sem texto na busca, mostra tudo, inclusive "Selecione..." ou "Nenhum".
  function desenharLista() {
    const procurado = simplificar(busca.value.trim());
    const visiveis = procurado
      ? opcoes.filter((opcao) => simplificar(opcao.textContent).includes(procurado))
      : [inicial, ...opcoes];

    if (visiveis.length === 0) {
      const aviso = document.createElement('div');
      aviso.className = 'dropdown-item-text text-body-secondary';
      aviso.textContent = 'Nenhum resultado';
      lista.replaceChildren(aviso);
      return;
    }
    lista.replaceChildren(...visiveis.map(criarItem));
  }

  busca.addEventListener('input', desenharLista);

  // Enter escolhe o primeiro resultado (sem enviar o formulário); seta para baixo vai à lista.
  busca.addEventListener('keydown', (evento) => {
    const primeiro = lista.querySelector('button');
    if (evento.key === 'Enter') {
      evento.preventDefault();
      if (busca.value.trim() && primeiro) {
        primeiro.click();
      }
    } else if (evento.key === 'ArrowDown' && primeiro) {
      evento.preventDefault();
      primeiro.focus();
    }
  });

  // Cada vez que a lista abre, começa com a busca vazia e já com o cursor nela.
  botao.addEventListener('show.bs.dropdown', () => {
    busca.value = '';
    desenharLista();
  });
  botao.addEventListener('shown.bs.dropdown', () => busca.focus());

  atualizar();

  return {
    grupo: campo.grupo,
    foco: botao,
    atualizar,
    mostrarErro(texto) {
      campo.mostrarErro(texto);
      botao.classList.add('is-invalid');
    },
    limparErro() {
      campo.limparErro();
      botao.classList.remove('is-invalid');
    },
  };
}
