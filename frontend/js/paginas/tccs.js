// Listagem de TCCs.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { carregarComRelacoes, campoPorId } from '../dados/juncoes.js';
import { textoOuTraco } from '../utils/formatadores.js';

const conteudo = montarLayout('tccs.html');

// Busca os TCCs e troca os IDs de aluno e orientador pelos nomes.
async function carregarTccs(busca) {
  const { itens, indices } = await carregarComRelacoes('tccs', busca, ['alunos', 'professores']);

  return itens.map((tcc) => ({
    ...tcc,
    nomeDoAluno: campoPorId(indices.alunos, tcc.aluno),
    nomeDoOrientador: campoPorId(indices.professores, tcc.orientador),
  }));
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

montarListagem({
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
    { titulo: 'Status', valor: (tcc) => textoOuTraco(tcc.status_display) },
    { titulo: 'PDF', valor: criarLinkDoPdf },
  ],
});
