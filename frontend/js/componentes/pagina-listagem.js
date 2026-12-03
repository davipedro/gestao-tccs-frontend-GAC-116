// Listagem completa: título, busca, tabela, estados e paginação.
// Cada página só informa as colunas e de onde vêm os dados.
import { criarBusca } from './busca.js';
import { mostrarCarregando, mostrarVazio, mostrarErro } from './estados.js';
import { desenharTabela } from './tabela.js';
import { fatiar, desenharPaginacao } from './paginacao.js';

const POR_PAGINA = 10;

// opcoes:
//   elemento         onde desenhar (o <main> devolvido por montarLayout)
//   titulo           título da página
//   placeholderBusca texto de ajuda do campo de busca
//   colunas          [{ titulo, valor: (item) => texto ou elemento }]
//   carregar         async (busca) => lista de itens já prontos para as colunas
//   textoParaBusca   opcional. (item) => texto. Se existir, a busca é feita no
//                    navegador (para recursos sem ?search= na API); se não, a busca
//                    é enviada à API.
//   acoes            opcional. Elemento colocado ao lado do título (por exemplo, um botão)
//
// Devolve { recarregar }: busca os dados de novo mantendo a página atual.
export function montarListagem(opcoes) {
  const buscaNoNavegador = typeof opcoes.textoParaBusca === 'function';

  let itens = [];
  let termo = '';
  let pagina = 1;
  let carregado = false; // há dados para mostrar (falso enquanto carrega ou após erro)
  let numeroDoPedido = 0; // descarta respostas antigas se o usuário digitar rápido

  const cabecalho = document.createElement('div');
  cabecalho.className = 'd-flex justify-content-between align-items-center flex-wrap gap-2 mb-3';
  const titulo = document.createElement('h1');
  titulo.className = 'h3 mb-0';
  titulo.textContent = opcoes.titulo;
  cabecalho.append(titulo);
  if (opcoes.acoes) {
    cabecalho.append(opcoes.acoes);
  }

  const areaBusca = document.createElement('div');
  areaBusca.className = 'mb-3';
  const areaEstado = document.createElement('div');
  const areaTabela = document.createElement('div');

  const rodape = document.createElement('div');
  rodape.className = 'd-flex justify-content-between align-items-center flex-wrap gap-2';
  const textoDoRodape = document.createElement('span');
  textoDoRodape.className = 'text-body-secondary small';
  const areaPaginacao = document.createElement('nav');
  areaPaginacao.setAttribute('aria-label', 'Páginas');
  rodape.append(textoDoRodape, areaPaginacao);

  opcoes.elemento.replaceChildren(cabecalho, areaBusca, areaEstado, areaTabela, rodape);

  function limparTabela() {
    areaTabela.replaceChildren();
    textoDoRodape.textContent = '';
    areaPaginacao.replaceChildren();
  }

  function itensDaBusca() {
    if (!buscaNoNavegador || !termo) {
      return itens;
    }
    const procurado = termo.toLowerCase();
    return itens.filter((item) => opcoes.textoParaBusca(item).toLowerCase().includes(procurado));
  }

  function desenhar() {
    const lista = itensDaBusca();

    if (lista.length === 0) {
      limparTabela();
      mostrarVazio(areaEstado, termo ? `Nenhum resultado para "${termo}".` : 'Nenhum registro cadastrado.');
      return;
    }

    areaEstado.replaceChildren();
    const { visiveis, totalPaginas } = fatiar(lista, pagina, POR_PAGINA);
    desenharTabela(areaTabela, opcoes.colunas, visiveis);

    const inicio = (pagina - 1) * POR_PAGINA;
    const fim = Math.min(inicio + POR_PAGINA, lista.length);
    textoDoRodape.textContent = `Mostrando ${inicio + 1} a ${fim} de ${lista.length}`;

    desenharPaginacao(areaPaginacao, pagina, totalPaginas, (novaPagina) => {
      pagina = novaPagina;
      desenhar();
    });
  }

  async function carregarDados(comIndicador) {
    numeroDoPedido += 1;
    const meuPedido = numeroDoPedido;

    if (comIndicador) {
      carregado = false;
      limparTabela();
      mostrarCarregando(areaEstado);
    }

    try {
      const resultado = await opcoes.carregar(buscaNoNavegador ? '' : termo);
      if (meuPedido !== numeroDoPedido) {
        return;
      }
      itens = resultado;
      carregado = true;
      desenhar();
    } catch (erro) {
      if (meuPedido !== numeroDoPedido) {
        return;
      }
      carregado = false;
      limparTabela();
      mostrarErro(areaEstado, erro.message, () => carregarDados(true));
    }
  }

  criarBusca(areaBusca, opcoes.placeholderBusca, (texto) => {
    termo = texto;
    pagina = 1;
    if (!buscaNoNavegador) {
      carregarDados(false);
    } else if (carregado) {
      // sem dados, mantém o carregando ou o erro na tela
      desenhar();
    }
  });

  carregarDados(true);

  return { recarregar: () => carregarDados(false) };
}
