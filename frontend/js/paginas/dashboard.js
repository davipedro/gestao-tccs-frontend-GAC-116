// Dashboard: estatísticas dos TCCs.
import { montarLayout } from '../componentes/layout.js';
import { mostrarCarregando, mostrarVazio, mostrarErro } from '../componentes/estados.js';
import { desenharGrafico } from '../componentes/grafico.js';
import { obterEstatisticas } from '../api.js';
import { STATUS } from '../utils/formatadores.js';

const conteudo = montarLayout('index.html');

// Opções do seletor "Agrupar por": chave na resposta da API e texto na tela.
const AGRUPAMENTOS = [
  { chave: 'por_tipo', texto: 'Tipo' },
  { chave: 'por_idioma', texto: 'Idioma' },
  { chave: 'por_semestre', texto: 'Semestre' },
  { chave: 'por_curso', texto: 'Curso' },
  { chave: 'por_departamento', texto: 'Departamento' },
  { chave: 'por_unidade_academica', texto: 'Unidade acadêmica' },
  { chave: 'por_coorientador', texto: 'Coorientador' },
];
const AGRUPAMENTO_INICIAL = 'por_curso';

const titulo = document.createElement('h1');
titulo.className = 'h3 mb-3';
titulo.textContent = 'Dashboard';

const area = document.createElement('div');
conteudo.replaceChildren(titulo, area);

function criarCartao(rotulo, numero) {
  const coluna = document.createElement('div');
  coluna.className = 'col';

  const cartao = document.createElement('div');
  cartao.className = 'card h-100 text-center';

  const corpo = document.createElement('div');
  corpo.className = 'card-body';

  const nome = document.createElement('div');
  nome.className = 'text-body-secondary small';
  nome.textContent = rotulo;

  const valor = document.createElement('div');
  valor.className = 'fs-2 fw-semibold';
  valor.textContent = numero;

  corpo.append(nome, valor);
  cartao.append(corpo);
  coluna.append(cartao);
  return coluna;
}

// Total geral e um cartão por status. A API omite os status sem TCC: valem 0.
function criarCartoes(estatisticas) {
  const linha = document.createElement('div');
  linha.className = 'row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mb-3';

  linha.append(criarCartao('Total', estatisticas.total_geral));
  for (const status of STATUS) {
    linha.append(criarCartao(status.nome, estatisticas.por_status[status.nome] || 0));
  }
  return linha;
}

// { "Matemática": 24 } -> [{ rotulo: 'Matemática', valor: 24 }]
function paraLista(grupo) {
  return Object.entries(grupo).map(([rotulo, valor]) => ({ rotulo, valor }));
}

function doMaiorParaOMenor(grupo) {
  return paraLista(grupo).sort((a, b) => b.valor - a.valor);
}

// "2024/1" já se ordena corretamente como texto.
function emOrdemDeSemestre(grupo) {
  return paraLista(grupo).sort((a, b) => a.rotulo.localeCompare(b.rotulo));
}

// Cartão com título. "areaDoGrafico" é onde o gráfico será desenhado.
function criarPainel(textoDoTitulo, largura, controle) {
  const coluna = document.createElement('div');
  coluna.className = largura;

  const cartao = document.createElement('div');
  cartao.className = 'card h-100';

  const corpo = document.createElement('div');
  corpo.className = 'card-body';

  const cabecalho = document.createElement('div');
  cabecalho.className = 'd-flex justify-content-between align-items-center flex-wrap gap-2 mb-3';
  const tituloDoPainel = document.createElement('h2');
  tituloDoPainel.className = 'h5 mb-0';
  tituloDoPainel.textContent = textoDoTitulo;
  cabecalho.append(tituloDoPainel);
  if (controle) {
    cabecalho.append(controle);
  }

  const areaDoGrafico = document.createElement('div');

  corpo.append(cabecalho, areaDoGrafico);
  cartao.append(corpo);
  coluna.append(cartao);
  return { coluna, areaDoGrafico };
}

function criarSeletor() {
  const grupo = document.createElement('div');
  grupo.className = 'd-flex align-items-center gap-2';

  const rotulo = document.createElement('label');
  rotulo.className = 'small text-nowrap';
  rotulo.htmlFor = 'agrupar-por';
  rotulo.textContent = 'Agrupar por';

  const select = document.createElement('select');
  select.id = 'agrupar-por';
  select.className = 'form-select form-select-sm';
  for (const agrupamento of AGRUPAMENTOS) {
    const opcao = document.createElement('option');
    opcao.value = agrupamento.chave;
    opcao.textContent = agrupamento.texto;
    select.append(opcao);
  }
  select.value = AGRUPAMENTO_INICIAL;

  grupo.append(rotulo, select);
  return { grupo, select };
}

// Desenha os cartões e os três gráficos a partir da mesma resposta.
function desenharDashboard(estatisticas) {
  const seletor = criarSeletor();
  const porStatus = criarPainel('Por status', 'col-lg-5');
  const agrupado = criarPainel('Comparativo', 'col-lg-7', seletor.grupo);
  const porOrientador = criarPainel('Por orientador', 'col-12');

  const linha = document.createElement('div');
  linha.className = 'row g-3';
  linha.append(porStatus.coluna, agrupado.coluna, porOrientador.coluna);

  // Os painéis entram na página antes dos gráficos, para o Chart.js medir o espaço.
  area.replaceChildren(criarCartoes(estatisticas), linha);

  desenharGrafico(
    porStatus.areaDoGrafico,
    'rosca',
    STATUS.map((status) => ({ rotulo: status.nome, valor: estatisticas.por_status[status.nome] || 0 })),
    'TCCs por status',
  );
  desenharGrafico(
    porOrientador.areaDoGrafico,
    'barras-horizontais',
    doMaiorParaOMenor(estatisticas.por_orientador),
    'TCCs por orientador',
  );

  // Trocar o seletor só redesenha: os dados já estão aqui, sem novo pedido.
  let graficoAgrupado = null;
  function desenharAgrupamento() {
    if (graficoAgrupado) {
      graficoAgrupado.destroy();
    }

    const chave = seletor.select.value;
    const semestre = chave === 'por_semestre';
    const grupo = estatisticas[chave];

    graficoAgrupado = desenharGrafico(
      agrupado.areaDoGrafico,
      semestre ? 'barras' : 'barras-horizontais',
      semestre ? emOrdemDeSemestre(grupo) : doMaiorParaOMenor(grupo),
      `TCCs por ${seletor.select.selectedOptions[0].textContent.toLowerCase()}`,
    );
  }
  seletor.select.addEventListener('change', desenharAgrupamento);
  desenharAgrupamento();
}

// Um único pedido: o backend já devolve tudo contado.
async function carregar() {
  mostrarCarregando(area);

  try {
    const estatisticas = await obterEstatisticas();

    if (estatisticas.total_geral === 0) {
      mostrarVazio(area, 'Nenhum TCC cadastrado.');
      return;
    }

    desenharDashboard(estatisticas);
  } catch (erro) {
    mostrarErro(area, erro.message, carregar);
  }
}

carregar();
