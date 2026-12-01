// Status do TCC. Os nomes precisam ser idênticos aos do backend (com acento),
// porque as estatísticas usam esses nomes como chave.
export const STATUS = [
  { codigo: '0', nome: 'Em Elaboração' },
  { codigo: '1', nome: 'Enviado' },
  { codigo: '2', nome: 'Aprovado' },
  { codigo: '3', nome: 'Reprovado' },
];

// Mostra "—" quando o valor não existe.
export function textoOuTraco(valor) {
  if (valor === null || valor === undefined || valor === '') {
    return '—';
  }
  return String(valor);
}
