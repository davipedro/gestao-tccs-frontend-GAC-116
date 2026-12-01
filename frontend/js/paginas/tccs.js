// Página provisória: será substituída pela tela de TCCs.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('tccs.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'TCCs';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
