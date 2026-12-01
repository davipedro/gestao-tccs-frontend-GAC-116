// Página provisória: será substituída pela tela de Novo TCC.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('tcc-novo.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Novo TCC';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
