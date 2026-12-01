// Página provisória: será substituída pela tela de Unidades Acadêmicas.
import { montarLayout } from '../componentes/layout.js';

const conteudo = montarLayout('unidades-academicas.html');

const titulo = document.createElement('h1');
titulo.className = 'h3';
titulo.textContent = 'Unidades Acadêmicas';

const aviso = document.createElement('p');
aviso.className = 'text-body-secondary';
aviso.textContent = 'Em construção.';

conteudo.replaceChildren(titulo, aviso);
