// Gráficos com Chart.js (objeto global "Chart", carregado no HTML).
import { mostrarVazio } from './estados.js';

const ALTURA_PADRAO = 300;
const ALTURA_POR_BARRA = 36;

// O Chart.js não segue o tema do Bootstrap sozinho: copiamos as cores atuais
// para os textos, as linhas de grade e a separação das fatias.
function aplicarCoresDoTema(grafico) {
  const estilo = getComputedStyle(document.documentElement);
  const cor = (variavel) => estilo.getPropertyValue(variavel).trim();

  if (grafico.config.type === 'doughnut') {
    grafico.options.plugins.legend.labels.color = cor('--bs-secondary-color');
    grafico.data.datasets[0].borderColor = cor('--bs-body-bg');
  } else {
    for (const eixo of [grafico.options.scales.x, grafico.options.scales.y]) {
      eixo.ticks.color = cor('--bs-secondary-color');
      eixo.grid.color = cor('--bs-border-color');
    }
  }
  grafico.update();
}

// Ao trocar o tema, repinta os gráficos que já estão na tela.
document.addEventListener('tema-alterado', () => {
  Object.values(Chart.instances).forEach(aplicarCoresDoTema);
});

// Quebra um nome longo em várias linhas, para caber no eixo em telas pequenas.
function quebrarEmLinhas(texto, maximo) {
  const linhas = [];
  let linha = '';
  for (const palavra of texto.split(' ')) {
    if (linha && `${linha} ${palavra}`.length > maximo) {
      linhas.push(linha);
      linha = palavra;
    } else {
      linha = linha ? `${linha} ${palavra}` : palavra;
    }
  }
  linhas.push(linha);
  return linhas;
}

function opcoesDeBarras(horizontal) {
  const eixoDosValores = { beginAtZero: true, ticks: { precision: 0 } };
  const eixoDosNomes = {};

  if (horizontal) {
    eixoDosNomes.ticks = {
      autoSkip: false, // mostra todos os nomes
      callback(valor) {
        return quebrarEmLinhas(this.getLabelForValue(valor), this.chart.width < 500 ? 18 : 40);
      },
    };
  }

  return {
    indexAxis: horizontal ? 'y' : 'x',
    plugins: { legend: { display: false } },
    scales: horizontal
      ? { x: eixoDosValores, y: eixoDosNomes }
      : { x: eixoDosNomes, y: eixoDosValores },
  };
}

// Desenha um gráfico dentro de "elemento".
//   tipo       'rosca', 'barras' (verticais) ou 'barras-horizontais'
//   dados      [{ rotulo: 'Matemática', valor: 24 }]
//   descricao  o que o gráfico mostra, para leitores de tela
// Devolve o gráfico (chame destroy() antes de desenhar outro no lugar)
// ou null quando não há dados.
export function desenharGrafico(elemento, tipo, dados, descricao) {
  if (dados.length === 0) {
    mostrarVazio(elemento, 'Sem dados');
    return null;
  }

  const rosca = tipo === 'rosca';
  const horizontal = tipo === 'barras-horizontais';

  const area = document.createElement('div');
  area.className = 'position-relative';
  // barras horizontais ficam mais altas quanto mais nomes houver
  const altura = horizontal ? Math.max(ALTURA_PADRAO, dados.length * ALTURA_POR_BARRA) : ALTURA_PADRAO;
  area.style.height = `${altura}px`;

  const tela = document.createElement('canvas');
  tela.setAttribute('role', 'img');
  const resumo = dados.map((item) => `${item.rotulo}: ${item.valor}`).join(', ');
  tela.setAttribute('aria-label', `${descricao}. ${resumo}`);

  area.append(tela);
  elemento.replaceChildren(area);

  const opcoes = rosca ? { plugins: { legend: { position: 'bottom' } } } : opcoesDeBarras(horizontal);

  const grafico = new Chart(tela, {
    type: rosca ? 'doughnut' : 'bar',
    data: {
      labels: dados.map((item) => item.rotulo),
      datasets: [{ label: 'TCCs', data: dados.map((item) => item.valor) }],
    },
    options: { ...opcoes, responsive: true, maintainAspectRatio: false },
  });
  aplicarCoresDoTema(grafico);
  return grafico;
}
