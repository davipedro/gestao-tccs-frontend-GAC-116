// Validações do formulário de cadastro de TCC.

// Campos que o backend exige. Coorientador, semestre e arquivo são opcionais.
export const OBRIGATORIOS = [
  'titulo',
  'resumo',
  'palavras_chave',
  'tipo',
  'idioma',
  'aluno',
  'orientador',
  'presidente',
  'primeiro_membro',
  'segundo_membro',
];

// Confere só a extensão do nome. O tipo (MIME) que o navegador informa também vem da
// extensão; uma validação confiável do conteúdo caberia ao backend.
export function ehPdf(arquivo) {
  return arquivo.name.toLowerCase().endsWith('.pdf');
}

// valores: { titulo: '...', tipo: 'ARTIGO', ... } (texto de cada campo)
// arquivo: o File escolhido, ou undefined
// Devolve os erros por campo: { titulo: 'Este campo é obrigatório.' }. Vazio = tudo certo.
export function validarTcc(valores, arquivo) {
  const erros = {};

  for (const nome of OBRIGATORIOS) {
    if (!valores[nome] || valores[nome].trim() === '') {
      erros[nome] = 'Este campo é obrigatório.';
    }
  }

  if (arquivo && !ehPdf(arquivo)) {
    erros.arquivo = 'Envie um arquivo PDF.';
  }

  return erros;
}
