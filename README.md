# Gestão de TCCs - Front-end

Front-end do Sistema de Gestão de TCCs, desenvolvido para o Trabalho Prático 2 da
disciplina GAC116. A interface consome a API REST (Django REST Framework) fornecida
pelo professor, que está na pasta `backend/`.

## Integrantes

- Davi Pedro
- Vinícius Oliveira

## Tecnologias

- HTML, CSS e JavaScript puro (módulos ES), sem etapa de build
- Bootstrap 5.3.9, para layout e componentes
- Chart.js 4.6.2, para os gráficos do dashboard
- Django REST Framework, no backend (já pronto)

Bootstrap e Chart.js são carregados por CDN. Não há `npm install`.

## Como executar

Pré-requisito: Python 3 instalado. Use dois terminais, um para o backend e outro para o front.

### 1. Backend

Na raiz do repositório:

```bash
cd backend
python -m venv venv
```

Ative o ambiente virtual:

```bash
# Linux/macOS
source venv/bin/activate

# Windows
venv\Scripts\activate
```

Instale as dependências, crie o banco, carregue os dados iniciais e inicie o servidor:

```bash
pip install -r requirements.txt
python manage.py migrate
python load.py
python manage.py runserver
```

A API fica em `http://127.0.0.1:8000/api/`.

### 2. Front-end

Na raiz do repositório:

```bash
cd frontend
python -m http.server 5500
```

Abra `http://127.0.0.1:5500` no navegador. O backend precisa estar ligado, senão as telas
mostram a mensagem "Não foi possível conectar ao servidor".

O endereço da API está em `frontend/js/config.js`, caso precise mudar.

## Funcionalidades

| Tela | Arquivo | O que faz |
|---|---|---|
| Dashboard | `index.html` | Cartões com o total e cada status, rosca por status, barras por orientador e um gráfico com o seletor "Agrupar por" (tipo, idioma, semestre, curso, departamento, unidade acadêmica ou coorientador) |
| TCCs | `tccs.html` | Lista com os cadastrados por último primeiro, busca por título e resumo, link para o PDF e alteração do status na própria linha |
| Novo TCC | `tcc-novo.html` | Cadastro com validação dos campos obrigatórios, busca dentro das listas de aluno e professores e upload opcional de PDF |
| Alunos | `alunos.html` | Lista com o curso de cada aluno e busca por nome ou matrícula |
| Professores | `professores.html` | Lista com o departamento de cada professor e busca por nome |
| Cursos | `cursos.html` | Lista com sigla e código |
| Departamentos | `departamentos.html` | Lista com a unidade acadêmica |
| Unidades Acadêmicas | `unidades-academicas.html` | Lista com a sigla |

Em todas as telas:

- avisos de carregando, de lista vazia e de erro (inclusive com o backend desligado);
- listagens com 20 itens por página;
- layout adaptado para telas pequenas;
- modo claro e escuro, pelo botão do menu, com a escolha lembrada pelo navegador.

Como o front usa a API:

- A API devolve só o ID dos registros relacionados. O front busca cada lista uma vez e troca os
  IDs por nomes (`js/dados/juncoes.js`), sem um pedido por linha.
- Alunos, professores e TCCs são buscados pela API (`?search=`). Cursos, departamentos e unidades
  acadêmicas são filtrados no navegador, porque a API não oferece busca para eles.
- A API não pagina: a paginação é feita no navegador.
- O upload aceita arquivos com extensão `.pdf`. O front não confere o conteúdo do arquivo.

## Estrutura de pastas

```text
backend/                     # API em Django REST Framework (fornecida pelo professor)
frontend/
├── index.html               # dashboard
├── tccs.html                # listagem de TCCs
├── tcc-novo.html            # cadastro de TCC
├── alunos.html
├── professores.html
├── cursos.html
├── departamentos.html
├── unidades-academicas.html
├── css/estilos.css          # ajustes sobre o Bootstrap
└── js/
    ├── config.js            # endereço da API
    ├── tema.js              # aplica o modo claro ou escuro ao abrir a página
    ├── api.js               # único ponto de acesso ao backend
    ├── dados/juncoes.js     # troca IDs por nomes
    ├── componentes/         # menu, listagem, tabela, busca, paginação, avisos, campos e gráfico
    ├── paginas/             # um arquivo por página (dashboard.js para o index.html)
    └── utils/               # listas fixas, formatação e validação
```
