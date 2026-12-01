// Página provisória: será substituída pela tela de Departamentos.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('departamentos.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Departamentos';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
