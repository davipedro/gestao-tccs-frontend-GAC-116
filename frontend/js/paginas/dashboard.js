// Página provisória: será substituída pela tela de Dashboard.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('index.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Dashboard';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
