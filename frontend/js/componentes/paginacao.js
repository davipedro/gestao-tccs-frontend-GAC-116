// Paginação feita no navegador: o backend manda a lista inteira
// e aqui mostramos só uma parte dela por vez.

// Devolve os itens da página pedida (a primeira é a 1) e o total de páginas.
export function fatiar(itens, pagina, porPagina = 10) {
  const totalPaginas = Math.ceil(itens.length / porPagina);
  const inicio = (pagina - 1) * porPagina;
  const visiveis = itens.slice(inicio, inicio + porPagina);
  return { visiveis, totalPaginas };
}

function criarBotao(numero, ativo, aoMudar) {
  const item = document.createElement('li');
  item.className = 'page-item';
  if (ativo) {
    item.classList.add('active');
  }

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'page-link';
  botao.textContent = numero;
  if (ativo) {
    botao.setAttribute('aria-current', 'page');
  }
  botao.addEventListener('click', () => aoMudar(numero));

  item.append(botao);
  return item;
}

// Desenha os botões das páginas dentro de "elemento".
// Com uma página só (ou nenhuma), não desenha nada.
export function desenharPaginacao(elemento, atual, totalPaginas, aoMudar) {
  elemento.replaceChildren();
  if (totalPaginas <= 1) {
    return;
  }

  const lista = document.createElement('ul');
  lista.className = 'pagination pagination-sm flex-wrap mb-0';
  for (let numero = 1; numero <= totalPaginas; numero++) {
    lista.append(criarBotao(numero, numero === atual, aoMudar));
  }
  elemento.append(lista);
}
