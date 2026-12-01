// Página provisória: será substituída pela tela de Alunos.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('alunos.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Alunos';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
