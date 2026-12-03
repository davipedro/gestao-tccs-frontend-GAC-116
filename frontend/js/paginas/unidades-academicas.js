// Listagem de unidades acadêmicas.
import { montarLayout } from '../componentes/layout.js';
import { montarListagem } from '../componentes/pagina-listagem.js';
import { listar } from '../api.js';

const conteudo = montarLayout('unidades-academicas.html');

montarListagem({
  elemento: conteudo,
  titulo: 'Unidades Acadêmicas',
  placeholderBusca: 'Buscar por nome ou sigla...',
  carregar: () => listar('unidades-academicas'),
  // A API não tem ?search= para unidades acadêmicas: a busca é feita no navegador.
  textoParaBusca: (unidade) => `${unidade.nome} ${unidade.sigla}`,
  colunas: [
    { titulo: 'Nome', valor: (unidade) => unidade.nome },
    { titulo: 'Sigla', valor: (unidade) => unidade.sigla },
  ],
});
