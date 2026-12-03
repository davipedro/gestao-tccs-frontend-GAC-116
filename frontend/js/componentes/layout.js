// Menu de navegação comum a todas as páginas.
const LINKS = [
  { arquivo: 'index.html', texto: 'Dashboard' },
  { arquivo: 'tccs.html', texto: 'TCCs' },
  { arquivo: 'alunos.html', texto: 'Alunos' },
  { arquivo: 'professores.html', texto: 'Professores' },
  { arquivo: 'cursos.html', texto: 'Cursos' },
  { arquivo: 'departamentos.html', texto: 'Departamentos' },
  { arquivo: 'unidades-academicas.html', texto: 'Unidades Acadêmicas' },
];

function criarItemDoMenu(link, arquivoAtual) {
  const item = document.createElement('li');
  item.className = 'nav-item';

  const anchor = document.createElement('a');
  anchor.className = 'nav-link';
  anchor.href = link.arquivo;
  anchor.textContent = link.texto;
  if (link.arquivo === arquivoAtual) {
    anchor.classList.add('active');
    anchor.setAttribute('aria-current', 'page');
  }

  item.append(anchor);
  return item;
}

// Alterna entre claro e escuro e guarda a escolha para as outras páginas.
function criarBotaoDeTema() {
  const raiz = document.documentElement;

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'btn btn-outline-secondary btn-sm align-self-start align-self-lg-center';

  function atualizar() {
    const escuro = raiz.getAttribute('data-bs-theme') === 'dark';
    const texto = escuro ? 'Usar modo claro' : 'Usar modo escuro';
    botao.textContent = escuro ? '☀️' : '🌙';
    botao.title = texto;
    botao.setAttribute('aria-label', texto);
  }

  botao.addEventListener('click', () => {
    const novo = raiz.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    raiz.setAttribute('data-bs-theme', novo);
    localStorage.setItem('tema', novo);
    atualizar();
    document.dispatchEvent(new CustomEvent('tema-alterado')); // os gráficos escutam
  });

  atualizar();
  return botao;
}

// Desenha o menu em <header id="menu"> e devolve o <main id="conteudo">,
// onde cada página coloca o seu conteúdo.
// arquivoAtual: nome do HTML da página, para destacar o item no menu.
export function montarLayout(arquivoAtual) {
  const menu = document.getElementById('menu');
  menu.className = 'navbar navbar-expand-lg bg-body-tertiary border-bottom';

  const container = document.createElement('div');
  container.className = 'container';

  const marca = document.createElement('a');
  marca.className = 'navbar-brand';
  marca.href = 'index.html';
  marca.textContent = 'Gestão de TCCs';

  const botao = document.createElement('button');
  botao.className = 'navbar-toggler';
  botao.type = 'button';
  botao.setAttribute('data-bs-toggle', 'collapse');
  botao.setAttribute('data-bs-target', '#itens-do-menu');
  botao.setAttribute('aria-controls', 'itens-do-menu');
  botao.setAttribute('aria-expanded', 'false');
  botao.setAttribute('aria-label', 'Abrir menu');
  const icone = document.createElement('span');
  icone.className = 'navbar-toggler-icon';
  botao.append(icone);

  const colapso = document.createElement('div');
  colapso.className = 'collapse navbar-collapse';
  colapso.id = 'itens-do-menu';

  const lista = document.createElement('ul');
  lista.className = 'navbar-nav me-auto mb-2 mb-lg-0';
  for (const link of LINKS) {
    lista.append(criarItemDoMenu(link, arquivoAtual));
  }

  colapso.append(lista, criarBotaoDeTema());
  container.append(marca, botao, colapso);
  menu.replaceChildren(container);

  return document.getElementById('conteudo');
}
