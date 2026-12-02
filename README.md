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
