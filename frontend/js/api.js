// Único lugar do front que conversa com o backend.
import { URL_API } from './config.js';

// Erro lançado quando a API falha.
// status: código HTTP (0 quando o servidor não responde)
// campos: erros por campo, no formato do backend: { titulo: ['Este campo é obrigatório.'] }
export class ErroApi extends Error {
  constructor(status, mensagem, campos = {}) {
    super(mensagem);
    this.status = status;
    this.campos = campos;
  }
}

async function pedir(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${URL_API}${caminho}`, opcoes);
  } catch (erro) {
    throw new ErroApi(0, 'Não foi possível conectar ao servidor. Verifique se o backend está ligado.');
  }

  if (!resposta.ok) {
    let corpo = {};
    try {
      corpo = await resposta.json();
    } catch (erro) {
      // resposta sem JSON: segue com o corpo vazio
    }

    if (resposta.status === 400) {
      throw new ErroApi(400, 'Verifique os campos informados.', corpo);
    }
    throw new ErroApi(resposta.status, `O servidor respondeu com erro (${resposta.status}).`);
  }

  return resposta.json();
}

// recurso: 'alunos', 'professores', 'cursos', 'departamentos', 'unidades-academicas' ou 'tccs'
export function listar(recurso, busca = '') {
  const parametros = busca ? `?search=${encodeURIComponent(busca)}` : '';
  return pedir(`/${recurso}/${parametros}`);
}

export function obterEstatisticas() {
  return pedir('/tccs/estatisticas/');
}

// formData: objeto FormData (multipart), necessário por causa do arquivo PDF.
// Não definimos Content-Type: o navegador monta sozinho, com o separador correto.
export function criarTcc(formData) {
  return pedir('/tccs/', { method: 'POST', body: formData });
}

// status: código de um caractere ('0', '1', '2' ou '3')
export function alterarStatus(id, status) {
  return pedir(`/tccs/${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
}
