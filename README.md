# 🎬 Cine Search

**Cine Search** é uma aplicação web moderna e responsiva para buscar informações sobre filmes e séries utilizando a **OMDb API**.

Esta aplicação começou como um projeto simples com **Vanilla JS** e foi migrada para o **Vite** para fins de estudo.

## Funcionalidades

- Pesquisa dinâmica de títulos de filmes e séries.
- Sugestões automáticas enquanto digita.
- Visualização detalhada com pôster, elenco, sinopse e outras informações.
- Alternância de tema claro/escuro com persistência.
- Totalmente responsivo e compatível com dispositivos móveis.

## Tecnologias Utilizadas

- [OMDb API](https://www.omdbapi.com/) – Fonte de dados de filmes e séries.
- [Vite](https://vite.dev/) – Bundler moderno para desenvolvimento frontend.
- [Bootstrap 5](https://getbootstrap.com/) – Estilização responsiva e componentes interativos.

## Estrutura do Projeto

    ├── index.html         # Arquivo HTML principal da aplicação
    ├── public/            # Arquivos públicos acessíveis diretamente
    ├── src/               # Código-fonte da aplicação
    │   ├── api/           # Comunicação com a OMDb API
    │   ├── components/    # Componentes reutilizáveis
    │   ├── elements/      # Elementos do DOM
    │   ├── icons/         # Imagens e SVGs importados como módulos
    │   ├── style/         # Arquivos CSS
    │   ├── ui/            # Funções de UI e utilitários visuais
    │   ├── utils/         # Helpers gerais
    │   └── main.js        # Entry point da aplicação

## Como Executar

```bash
npm install
npm run dev
```

⚠️ Importante: Para funcionar corretamente, crie um arquivo .env na raiz com sua chave da OMDb:

```env
VITE_OMDb_API_KEY=chave
```

Acesse: http://localhost:5173

## Licença

Este projeto está licenciado sob a [Licença MIT](https://opensource.org/licenses/MIT).

## Autor

Rafael Carls
