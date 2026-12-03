// Listagem de alunos.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { carregarComRelacoes, campoPorId } from '../dados/juncoes.js';

const conteudo = montarLayout('alunos.html');

// Busca os alunos e troca o ID do curso pelo nome.
async function carregarAlunos(busca) {
  const { itens, indices } = await carregarComRelacoes('alunos', busca, ['cursos']);

  return itens.map((aluno) => ({
    ...aluno,
    nomeDoCurso: campoPorId(indices.cursos, aluno.curso),
  }));
}

montarListagem({
  elemento: conteudo,
  titulo: 'Alunos',
  placeholderBusca: 'Buscar por nome ou matrícula...',
  carregar: carregarAlunos,
  colunas: [
    { titulo: 'Nome', valor: (aluno) => aluno.nome },
    { titulo: 'Matrícula', valor: (aluno) => aluno.matricula },
    { titulo: 'Curso', valor: (aluno) => aluno.nomeDoCurso },
  ],
});
