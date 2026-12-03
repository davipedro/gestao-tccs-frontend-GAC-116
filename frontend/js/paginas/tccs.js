// Listagem de TCCs.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { mostrarToast } from '../componentes/toast.js';
import { carregarComRelacoes, campoPorId } from '../dados/juncoes.js';
import { alterarStatus } from '../api.js';
import { STATUS, textoOuTraco } from '../utils/formatadores.js';

const conteudo = montarLayout('tccs.html');

// Selects com envio em andamento: ID do TCC -> <select>. Se a tabela for redesenhada
// antes da resposta, o mesmo elemento volta para a linha, ainda desabilitado.
const emEnvio = new Map();

// Busca os TCCs e troca os IDs de aluno e orientador pelos nomes.
// Os cadastrados por último vêm primeiro: o ID cresce a cada cadastro.
async function carregarTccs(busca) {
  const { itens, indices } = await carregarComRelacoes('tccs', busca, ['alunos', 'professores']);

  return itens
    .map((tcc) => ({
      ...tcc,
      nomeDoAluno: campoPorId(indices.alunos, tcc.aluno),
      nomeDoOrientador: campoPorId(indices.professores, tcc.orientador),
    }))
    .sort((a, b) => b.id - a.id);
}

function criarBotaoNovo() {
  const botao = document.createElement('a');
  botao.className = 'btn btn-primary';
  botao.href = 'tcc-novo.html';
  botao.textContent = '+ Novo TCC';
  return botao;
}

// Link para o PDF em nova aba, ou "—" quando o TCC não tem arquivo.
function criarLinkDoPdf(tcc) {
  if (!tcc.arquivo) {
    return textoOuTraco(tcc.arquivo);
  }

  const link = document.createElement('a');
  link.href = tcc.arquivo;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Ver';
  link.setAttribute('aria-label', `Ver PDF de ${tcc.titulo}`);
  return link;
}

// Envia o novo status. Se der erro, o select volta ao valor anterior.
async function salvarStatus(tcc, select) {
  emEnvio.set(tcc.id, select);
  select.disabled = true;

  try {
    await alterarStatus(tcc.id, select.value);
  } catch (erro) {
    select.value = tcc.status;
    mostrarToast(`Não foi possível alterar o status. ${erro.message}`, 'danger');
    return;
  } finally {
    select.disabled = false;
    emEnvio.delete(tcc.id);
  }

  tcc.status = select.value;
  mostrarToast('Status alterado com sucesso.');
  listagem.recarregar(); // busca os dados de novo e mantém a página atual
}

function criarSelectDeStatus(tcc) {
  if (emEnvio.has(tcc.id)) {
    return emEnvio.get(tcc.id);
  }

  const select = document.createElement('select');
  select.className = 'form-select form-select-sm';
  select.setAttribute('aria-label', `Status de ${tcc.titulo}`);

  for (const status of STATUS) {
    const opcao = document.createElement('option');
    opcao.value = status.codigo;
    opcao.textContent = status.nome;
    select.append(opcao);
  }
  select.value = tcc.status;

  select.addEventListener('change', () => salvarStatus(tcc, select));
  return select;
}

const listagem = montarListagem({
  elemento: conteudo,
  titulo: 'TCCs',
  placeholderBusca: 'Buscar por título ou resumo...',
  acoes: criarBotaoNovo(),
  carregar: carregarTccs,
  colunas: [
    { titulo: 'Título', valor: (tcc) => tcc.titulo },
    { titulo: 'Aluno', valor: (tcc) => tcc.nomeDoAluno },
    { titulo: 'Orientador', valor: (tcc) => tcc.nomeDoOrientador },
    { titulo: 'Tipo', valor: (tcc) => textoOuTraco(tcc.tipo_display) },
    { titulo: 'Status', valor: criarSelectDeStatus },
    { titulo: 'PDF', valor: criarLinkDoPdf },
  ],
});
