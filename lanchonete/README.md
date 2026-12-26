# Sistema de Lanchonete

Este é um exercício de programação para praticar a criação de uma aplicação simples para uma lanchonete.

## O que o sistema faz

- Cadastra lanches com nome, preço e descrição.
- Exibe os lanches em um cardápio.
- Permite excluir lanches do cardápio.

## Tecnologias

- HTML e CSS para as páginas e o visual.
- JavaScript para as ações no navegador.
- Node.js para criar o servidor e a API.

## O que cada arquivo faz

### Backend
- `lanchonete/backend/servidor.js` — inicia o servidor e disponibiliza a API dos lanches. Permite listar, buscar, cadastrar e excluir lanches. Por enquanto, os dados ficam na memória e são perdidos quando o servidor é reiniciado.

### Cadastro
- `lanchonete/frontend/index.html` — exibe o formulário para cadastrar um lanche e o link para abrir o cardápio.
- `lanchonete/frontend/script.js` — pega os dados preenchidos no formulário e envia o novo lanche para o servidor.
- `lanchonete/frontend/style.css` — define a aparência da página de cadastro.

### Cardápio
- `lanchonete/frontend/cardapio.html` — estrutura a página do cardápio e carrega seus arquivos de estilo e JavaScript.
- `lanchonete/frontend/cardapio.js` — busca os lanches no servidor, exibe cada um em um cartão e permite excluí-los.
- `lanchonete/frontend/cardapio.css` — define a aparência dos cartões e organiza o cardápio para diferentes tamanhos de tela.

## Como executar

1. Abra um terminal na pasta principal do projeto.
2. Inicie o servidor com:

   ```bash
   node lanchonete/backend/servidor.js
   ```

3. Abra `lanchonete/frontend/index.html` no navegador.

O servidor usa a porta 3000. Os lanches ficam guardados na memória, então os novos cadastros são apagados quando o servidor é reiniciado.
