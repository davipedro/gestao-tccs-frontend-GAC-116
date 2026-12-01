// Aviso rápido no canto da tela (toast do Bootstrap). Some sozinho.
// Depende do script bootstrap.bundle carregado no HTML (objeto global "bootstrap").

function obterContainer() {
  let container = document.getElementById('area-de-toasts');
  if (!container) {
    container = document.createElement('div');
    container.id = 'area-de-toasts';
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    document.body.append(container);
  }
  return container;
}

// tipo: 'success' (padrão) ou 'danger'
export function mostrarToast(mensagem, tipo = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast align-items-center text-bg-${tipo} border-0`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.setAttribute('aria-atomic', 'true');

  const linha = document.createElement('div');
  linha.className = 'd-flex';

  const corpo = document.createElement('div');
  corpo.className = 'toast-body';
  corpo.textContent = mensagem;

  const fechar = document.createElement('button');
  fechar.type = 'button';
  fechar.className = 'btn-close btn-close-white me-2 m-auto';
  fechar.setAttribute('data-bs-dismiss', 'toast');
  fechar.setAttribute('aria-label', 'Fechar');

  linha.append(corpo, fechar);
  toast.append(linha);
  obterContainer().append(toast);

  toast.addEventListener('hidden.bs.toast', () => toast.remove());
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 4000 }).show();
}
