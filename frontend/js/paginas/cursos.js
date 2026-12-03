// Listagem de cursos.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { listar } from '../api.js';

const conteudo = montarLayout('cursos.html');

montarListagem({
  elemento: conteudo,
  titulo: 'Cursos',
  placeholderBusca: 'Buscar por nome, sigla ou código...',
  carregar: () => listar('cursos'),
  // A API não tem ?search= para cursos: a busca é feita no navegador.
  textoParaBusca: (curso) => `${curso.nome} ${curso.sigla} ${curso.codigo}`,
  colunas: [
    { titulo: 'Nome', valor: (curso) => curso.nome },
    { titulo: 'Sigla', valor: (curso) => curso.sigla },
    { titulo: 'Código', valor: (curso) => curso.codigo },
  ],
});
