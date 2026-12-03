// Cadastro de TCC.
import { montarLayout } from '../componentes/layout.js';
import { mostrarCarregando, mostrarErro } from '../componentes/estados.js';
import { mostrarToast } from '../componentes/toast.js';
import {
  criarCampo, criarCampoComBusca, criarEntrada, criarAreaDeTexto, criarSelect, criarCampoDeArquivo,
} from '../componentes/campos.js';
import { listar, criarTcc, ErroApi } from '../api.js';
import { TIPOS, IDIOMAS, SEMESTRES } from '../utils/formatadores.js';
import { OBRIGATORIOS, validarTcc } from '../utils/validacao.js';

// O cadastro pertence à área de TCCs, então o menu destaca "TCCs".
const conteudo = montarLayout('tccs.html');

function porNome(a, b) {
  return a.texto.localeCompare(b.texto, 'pt-BR');
}

// Opções dos selects de aluno e professores, em ordem alfabética.
function montarOpcoes(alunos, professores, departamentos) {
  const siglas = new Map(departamentos.map((d) => [d.id, d.sigla]));

  return {
    alunos: alunos
      .map((a) => ({ valor: a.id, texto: `${a.nome} (${a.matricula})` }))
      .sort(porNome),
    professores: professores
      .map((p) => ({ valor: p.id, texto: `${p.nome} (${siglas.get(p.departamento) || '—'})` }))
      .sort(porNome),
  };
}

// Um item por campo do formulário, na ordem em que aparecem na tela.
// comBusca: selects de aluno e professores, que têm listas longas.
function definirCampos(opcoes) {
  return [
    { nome: 'titulo', rotulo: 'Título', largura: 'col-12', controle: criarEntrada('titulo', 'text', 255) },
    { nome: 'resumo', rotulo: 'Resumo', largura: 'col-12', controle: criarAreaDeTexto('resumo') },
    { nome: 'palavras_chave', rotulo: 'Palavras-chave', largura: 'col-12', controle: criarEntrada('palavras_chave', 'text', 255) },
    { nome: 'tipo', rotulo: 'Tipo', largura: 'col-md-6', controle: criarSelect('tipo', TIPOS) },
    { nome: 'idioma', rotulo: 'Idioma', largura: 'col-md-6', controle: criarSelect('idioma', IDIOMAS) },
    { nome: 'aluno', comBusca: true, rotulo: 'Aluno', largura: 'col-12', controle: criarSelect('aluno', opcoes.alunos) },
    { nome: 'orientador', comBusca: true, rotulo: 'Orientador', largura: 'col-md-6', controle: criarSelect('orientador', opcoes.professores) },
    { nome: 'coorientador', comBusca: true, rotulo: 'Coorientador', largura: 'col-md-6', controle: criarSelect('coorientador', opcoes.professores, 'Nenhum') },
    { nome: 'presidente', comBusca: true, rotulo: 'Presidente da banca', largura: 'col-12', controle: criarSelect('presidente', opcoes.professores) },
    { nome: 'primeiro_membro', comBusca: true, rotulo: '1º membro da banca', largura: 'col-md-6', controle: criarSelect('primeiro_membro', opcoes.professores) },
    { nome: 'segundo_membro', comBusca: true, rotulo: '2º membro da banca', largura: 'col-md-6', controle: criarSelect('segundo_membro', opcoes.professores) },
    { nome: 'semestre_letivo_defesa', rotulo: 'Semestre da defesa', largura: 'col-md-6', controle: criarSelect('semestre_letivo_defesa', SEMESTRES, 'Não informado') },
    { nome: 'arquivo', rotulo: 'Arquivo PDF', largura: 'col-md-6', controle: criarCampoDeArquivo('arquivo', '.pdf,application/pdf') },
  ];
}

function desenharFormulario(opcoes) {
  const definicoes = definirCampos(opcoes);

  const formulario = document.createElement('form');
  formulario.noValidate = true; // as mensagens de erro são as nossas, não as do navegador

  const alertaGeral = document.createElement('div');
  alertaGeral.className = 'alert alert-danger d-none';
  alertaGeral.setAttribute('role', 'alert');

  const linha = document.createElement('div');
  linha.className = 'row g-3';

  // nome do campo -> { controle, grupo, mostrarErro, limparErro }
  const campos = {};
  for (const definicao of definicoes) {
    const montar = definicao.comBusca ? criarCampoComBusca : criarCampo;
    const campo = montar(definicao.rotulo, definicao.controle, OBRIGATORIOS.includes(definicao.nome));
    campos[definicao.nome] = { controle: definicao.controle, ...campo };

    const coluna = document.createElement('div');
    coluna.className = definicao.largura;
    coluna.append(campo.grupo);
    linha.append(coluna);
  }

  const botao = document.createElement('button');
  botao.type = 'submit';
  botao.className = 'btn btn-primary mt-4';
  botao.textContent = 'Cadastrar';

  formulario.append(alertaGeral, linha, botao);

  function limparErros() {
    alertaGeral.classList.add('d-none');
    for (const campo of Object.values(campos)) {
      campo.limparErro();
    }
  }

  function mostrarAlertaGeral(texto) {
    alertaGeral.textContent = texto;
    alertaGeral.classList.remove('d-none');
    alertaGeral.scrollIntoView({ block: 'nearest' });
  }

  // Mostra os erros junto de cada campo e leva o foco ao primeiro.
  function mostrarErrosDosCampos(erros) {
    let primeiro = null;
    for (const [nome, mensagem] of Object.entries(erros)) {
      campos[nome].mostrarErro(mensagem);
      primeiro = primeiro || campos[nome].foco || campos[nome].controle;
    }
    primeiro.focus();
  }

  function lerValores() {
    const valores = {};
    for (const [nome, campo] of Object.entries(campos)) {
      if (nome !== 'arquivo') {
        valores[nome] = campo.controle.value;
      }
    }
    return valores;
  }

  // Campos opcionais vazios não são enviados.
  function montarFormData(valores, arquivo) {
    const dados = new FormData();
    for (const [nome, valor] of Object.entries(valores)) {
      if (valor !== '') {
        dados.append(nome, valor);
      }
    }
    if (arquivo) {
      dados.append('arquivo', arquivo);
    }
    return dados;
  }

  // Erro 400 da API: { titulo: ['Este campo é obrigatório.'] }
  function tratarErro(erro) {
    if (!(erro instanceof ErroApi) || erro.status !== 400) {
      mostrarAlertaGeral(erro.message);
      return;
    }

    const doCampo = {};
    const gerais = [];
    for (const [nome, mensagens] of Object.entries(erro.campos)) {
      const texto = Array.isArray(mensagens) ? mensagens.join(' ') : String(mensagens);
      if (campos[nome]) {
        doCampo[nome] = texto;
      } else {
        gerais.push(texto);
      }
    }

    if (Object.keys(doCampo).length > 0) {
      mostrarErrosDosCampos(doCampo);
    }
    if (gerais.length > 0 || Object.keys(doCampo).length === 0) {
      mostrarAlertaGeral(gerais.join(' ') || erro.message);
    }
  }

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    limparErros();

    const valores = lerValores();
    const arquivo = campos.arquivo.controle.files[0];

    const erros = validarTcc(valores, arquivo);
    if (Object.keys(erros).length > 0) {
      mostrarErrosDosCampos(erros);
      return;
    }

    botao.disabled = true;
    botao.textContent = 'Salvando...';
    try {
      await criarTcc(montarFormData(valores, arquivo));
      mostrarToast('TCC cadastrado com sucesso.');
      formulario.reset();
      Object.values(campos).forEach((campo) => campo.atualizar?.()); // limpa o texto das listas
    } catch (erro) {
      tratarErro(erro);
    } finally {
      botao.disabled = false;
      botao.textContent = 'Cadastrar';
    }
  });

  return formulario;
}

function desenharCabecalho() {
  const cabecalho = document.createElement('div');
  cabecalho.className = 'd-flex justify-content-between align-items-center flex-wrap gap-2 mb-3';

  const titulo = document.createElement('h1');
  titulo.className = 'h3 mb-0';
  titulo.textContent = 'Novo TCC';

  const voltar = document.createElement('a');
  voltar.className = 'btn btn-outline-secondary';
  voltar.href = 'tccs.html';
  voltar.textContent = 'Voltar à listagem';

  cabecalho.append(titulo, voltar);
  return cabecalho;
}

// Busca as listas dos selects (alunos, professores e departamentos) e mostra o formulário.
async function carregar() {
  const area = document.createElement('div');
  conteudo.replaceChildren(desenharCabecalho(), area);
  mostrarCarregando(area);

  try {
    const [alunos, professores, departamentos] = await Promise.all([
      listar('alunos'),
      listar('professores'),
      listar('departamentos'),
    ]);
    area.replaceChildren(desenharFormulario(montarOpcoes(alunos, professores, departamentos)));
  } catch (erro) {
    mostrarErro(area, erro.message, carregar);
  }
}

carregar();
