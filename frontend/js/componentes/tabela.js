// Tabela genérica.
// colunas: [{ titulo: 'Nome', valor: (linha) => linha.nome }]
// "valor" pode devolver texto ou um elemento HTML (por exemplo, um link ou um select).
export function desenharTabela(elemento, colunas, linhas) {
  const tabela = document.createElement('table');
  tabela.className = 'table table-striped table-hover align-middle';

  const cabecalho = document.createElement('thead');
  const linhaDoCabecalho = document.createElement('tr');
  for (const coluna of colunas) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = coluna.titulo;
    linhaDoCabecalho.append(th);
  }
  cabecalho.append(linhaDoCabecalho);

  const corpo = document.createElement('tbody');
  for (const linha of linhas) {
    const tr = document.createElement('tr');
    for (const coluna of colunas) {
      const td = document.createElement('td');
      const conteudo = coluna.valor(linha);
      if (conteudo instanceof Node) {
        td.append(conteudo);
      } else {
        td.textContent = conteudo;
      }
      tr.append(td);
    }
    corpo.append(tr);
  }

  tabela.append(cabecalho, corpo);

  const envolucro = document.createElement('div');
  envolucro.className = 'table-responsive';
  envolucro.append(tabela);
  elemento.replaceChildren(envolucro);
}
