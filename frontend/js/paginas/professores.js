// Página provisória: será substituída pela tela de Professores.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('professores.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Professores';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
