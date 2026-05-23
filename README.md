# 🎬 TMDB Server

Servidor Node.js com renderização server-side consumindo a API do TMDB, estilizado com TailwindCSS.

## 🚀 Funcionalidades

- 🔍 Buscar filmes/séries pelo nome
- 📄 Visualizar detalhes de um item específico
- 🖼️ Tratamento de imagens ausentes (fallback de pôster)
- 🌐 Renderização server-side com HTML puro
- ⚡ Sem frameworks (Node.js nativo)

## 🛠️ Tecnologias utilizadas

- 🔍 Buscar filmes e séries pelo nome
- 📄 Visualizar detalhes completos de um título
- 🖼️ Fallback automático para imagens ausentes
- 🌐 Renderização server-side (SSR) com HTML puro
- 🎨 Interface responsiva com TailwindCSS
- ⚡ Sem frameworks backend (Node.js nativo)

## 📁 Estrutura do projeto

    TMDB-Server-main/
    │
    ├── app.js
    ├── index.html
    ├── style.css
    ├── script.js
    ├── noposter.jpg
    │
    ├── pages/
    │   ├── mediaList.js
    │   └── singleMedia.js
    │
    ├── utils/
    │   ├── getTmdb.js
    │   ├── getSingle.js
    │   └── getBlank.js
    │
    ├── .env.example
    ├── package.json
    └── package-lock.json

## ⚙️ Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env`:

    TMDB_API_KEY=sua_chave_da_api

### 3. Rodar o servidor

```bash
node app.js
```

Acesse: http://localhost:3000

## 📄 Licença

Livre para uso e modificação.

## 👨‍💻 Autor

Desenvolvido por João Peruzzo (2026)
