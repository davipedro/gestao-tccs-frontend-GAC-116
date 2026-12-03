// Listagem de professores.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { carregarComRelacoes, campoPorId } from '../dados/juncoes.js';

const conteudo = montarLayout('professores.html');

// Busca os professores e troca o ID do departamento pelo nome.
async function carregarProfessores(busca) {
  const { itens, indices } = await carregarComRelacoes('professores', busca, ['departamentos']);

  return itens.map((professor) => ({
    ...professor,
    nomeDoDepartamento: campoPorId(indices.departamentos, professor.departamento),
  }));
}

montarListagem({
  elemento: conteudo,
  titulo: 'Professores',
  placeholderBusca: 'Buscar por nome...',
  carregar: carregarProfessores,
  colunas: [
    { titulo: 'Nome', valor: (professor) => professor.nome },
    { titulo: 'Departamento', valor: (professor) => professor.nomeDoDepartamento },
  ],
});
