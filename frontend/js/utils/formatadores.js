// Status do TCC. Os nomes precisam ser idênticos aos do backend (com acento),
// porque as estatísticas usam esses nomes como chave.
export const STATUS = [
  { codigo: '0', nome: 'Em Elaboração' },
  { codigo: '1', nome: 'Enviado' },
  { codigo: '2', nome: 'Aprovado' },
  { codigo: '3', nome: 'Reprovado' },
];

// Outras listas fixas do backend (opções do TCC). O valor é o que a API recebe.
export const TIPOS = [
  { valor: 'MONOGRAFIA', texto: 'Monografia' },
  { valor: 'RELATORIO_ESTAGIO', texto: 'Relatório de Estágio' },
  { valor: 'RELATORIO_TECNICO', texto: 'Relatório Técnico' },
  { valor: 'ARTIGO', texto: 'Artigo' },
];

export const IDIOMAS = [
  { valor: 'PT', texto: 'Português' },
  { valor: 'EN', texto: 'Inglês' },
];

export const SEMESTRES = [
  '2020/1', '2020/2', '2021/1', '2021/2', '2022/1', '2022/2', '2023/1',
  '2023/2', '2024/1', '2024/2', '2025/1', '2025/2', '2026/1',
].map((semestre) => ({ valor: semestre, texto: semestre }));

// Mostra "—" quando o valor não existe.
export function textoOuTraco(valor) {
  if (valor === null || valor === undefined || valor === '') {
    return '—';
  }
  return String(valor);
}
