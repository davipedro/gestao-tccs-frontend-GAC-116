// Campo de busca. Chama aoBuscar(texto) depois que o usuário para de digitar,
// para não fazer um pedido a cada tecla.
export function criarBusca(elemento, placeholder, aoBuscar, espera = 300) {
  const campo = document.createElement('input');
  campo.type = 'search';
  campo.className = 'form-control';
  campo.placeholder = placeholder;
  campo.setAttribute('aria-label', placeholder);

  let temporizador;
  campo.addEventListener('input', () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => aoBuscar(campo.value.trim()), espera);
  });

  elemento.replaceChildren(campo);
}
