// Aplica o tema antes de a página aparecer, para não piscar em claro no modo escuro.
// Script comum (não é módulo), carregado no <head> de todas as páginas.
// Vale a escolha salva; sem escolha, segue a preferência do sistema.
const temaSalvo = localStorage.getItem('tema');
const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.setAttribute('data-bs-theme', temaSalvo || (sistemaEscuro ? 'dark' : 'light'));
