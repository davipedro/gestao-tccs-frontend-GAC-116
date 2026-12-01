// A API devolve só o ID dos registros relacionados (por exemplo, "aluno": 12).
// Para mostrar nomes, buscamos cada lista UMA vez e cruzamos em memória.
// Nunca fazemos um pedido por linha.
import { listar } from '../api.js';

// Transforma uma lista em um mapa: ID -> registro.
export function indexarPorId(lista) {
  const indice = new Map();
  for (const registro of lista) {
    indice.set(registro.id, registro);
  }
  return indice;
}

// Busca o recurso principal e os relacionados em paralelo.
// Exemplo: carregarComRelacoes('tccs', 'sistema', ['alunos', 'professores'])
// Retorna: { itens: [...], indices: { alunos: Map, professores: Map } }
export async function carregarComRelacoes(principal, busca, relacionados) {
  const [itens, ...listas] = await Promise.all([
    listar(principal, busca),
    ...relacionados.map((recurso) => listar(recurso)),
  ]);

  const indices = {};
  relacionados.forEach((recurso, posicao) => {
    indices[recurso] = indexarPorId(listas[posicao]);
  });

  return { itens, indices };
}

// Devolve o campo de um registro pelo ID, ou "—" se não existir.
export function campoPorId(indice, id, campo = 'nome') {
  const registro = indice.get(id);
  return registro ? registro[campo] : '—';
}
