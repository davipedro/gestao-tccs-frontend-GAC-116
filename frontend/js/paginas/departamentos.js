// Listagem de departamentos.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { carregarComRelacoes, campoPorId } from '../dados/juncoes.js';

const conteudo = montarLayout('departamentos.html');

// Busca os departamentos e troca o ID da unidade acadêmica pelo nome.
async function carregarDepartamentos() {
  const { itens, indices } = await carregarComRelacoes('departamentos', '', ['unidades-academicas']);

  return itens.map((departamento) => ({
    ...departamento,
    nomeDaUnidade: campoPorId(indices['unidades-academicas'], departamento.unidade_academica),
  }));
}

montarListagem({
  elemento: conteudo,
  titulo: 'Departamentos',
  placeholderBusca: 'Buscar por nome, sigla ou unidade...',
  carregar: carregarDepartamentos,
  // A API não tem ?search= para departamentos: a busca é feita no navegador.
  textoParaBusca: (departamento) => `${departamento.nome} ${departamento.sigla} ${departamento.nomeDaUnidade}`,
  colunas: [
    { titulo: 'Nome', valor: (departamento) => departamento.nome },
    { titulo: 'Sigla', valor: (departamento) => departamento.sigla },
    { titulo: 'Unidade acadêmica', valor: (departamento) => departamento.nomeDaUnidade },
  ],
});
