// Estados de uma área da tela: carregando, vazio e erro.
// Cada função apaga o conteúdo anterior de "elemento" e desenha o aviso.

export function mostrarCarregando(elemento) {
  const caixa = document.createElement('div');
  caixa.className = 'text-center text-body-secondary py-5';

  const spinner = document.createElement('div');
  spinner.className = 'spinner-border';
  spinner.setAttribute('role', 'status');

  const texto = document.createElement('div');
  texto.className = 'mt-2';
  texto.textContent = 'Carregando...';

  caixa.append(spinner, texto);
  elemento.replaceChildren(caixa);
}

export function mostrarVazio(elemento, mensagem = 'Nenhum registro encontrado.') {
  const aviso = document.createElement('div');
  aviso.className = 'text-center text-body-secondary py-5';
  aviso.textContent = mensagem;
  elemento.replaceChildren(aviso);
}

// aoTentarNovamente é opcional: se existir, aparece o botão "Tentar novamente".
export function mostrarErro(elemento, mensagem, aoTentarNovamente) {
  const alerta = document.createElement('div');
  alerta.className = 'alert alert-danger';
  alerta.setAttribute('role', 'alert');

  const texto = document.createElement('div');
  texto.textContent = mensagem;
  alerta.append(texto);

  if (aoTentarNovamente) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'btn btn-outline-danger btn-sm mt-2';
    botao.textContent = 'Tentar novamente';
    botao.addEventListener('click', aoTentarNovamente);
    alerta.append(botao);
  }

  elemento.replaceChildren(alerta);
}
