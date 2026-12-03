// Dashboard: estatísticas dos TCCs.
import { montarLayout } from '../componentes/layout.js';
import { mostrarCarregando, mostrarVazio, mostrarErro } from '../componentes/estados.js';
import { obterEstatisticas } from '../api.js';
import { STATUS } from '../utils/formatadores.js';

const conteudo = montarLayout('index.html');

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

// Um único pedido: o backend já devolve tudo contado.
async function carregar() {
  mostrarCarregando(area);

  try {
    const estatisticas = await obterEstatisticas();

    if (estatisticas.total_geral === 0) {
      mostrarVazio(area, 'Nenhum TCC cadastrado.');
      return;
    }

    area.replaceChildren(criarCartoes(estatisticas));
  } catch (erro) {
    mostrarErro(area, erro.message, carregar);
  }
}

carregar();
