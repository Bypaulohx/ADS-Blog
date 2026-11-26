# ADS Blog

Blog de programação feito com HTML, CSS e JavaScript puro. O layout mantém a identidade original em roxo e verde, mas ganhou organização, filtros funcionais, paginação real e uma versão que se ajusta ao celular.

## O que tem aqui

- Artigos cadastrados em um único arquivo de dados e renderizados na página.
- Busca por título, categoria e resumo, sem diferenciar maiúsculas de acentos.
- Filtros por categoria com paginação de seis artigos por página.
- Leitura do artigo em uma janela modal, sem sair da página.
- Formulário de newsletter com validação de e-mail e consentimento.
- Cabeçalho responsivo, menu no mobile e navegação por teclado.
- Mensagens de retorno para as ações que ainda não têm backend.

## Rodando localmente

Abra o `index.html` no navegador. Para servir via HTTP:

```bash
npx serve .
```

Depois acesse `http://localhost:3000`.

## Publicando no GitHub Pages

No repositório, abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e `/ (root)`, e salve. O site ficará disponível em `https://bypaulohx.github.io/ADS-Blog/`.

## Estrutura

```
.
├── assets/images/          ilustrações, logo e imagem de fundo
├── css/
│   ├── base.css            variáveis, reset e tipografia
│   ├── layout.css          cabeçalho, seções, rodapé e responsividade
│   └── components.css      botões, cartões, filtros, modal e formulário
├── js/
│   ├── data.js             lista de artigos
│   ├── ui.js               criação dos elementos da interface
│   └── app.js              busca, filtros, paginação e eventos
└── index.html
```

## Tecnologias

HTML semântico, CSS com variáveis e media queries, JavaScript com DOM API. Ícones do Bootstrap Icons e fonte Inter do Google Fonts.

Projeto feito apenas para estudo. As ilustrações pertencem aos seus respectivos autores e são usadas aqui como parte da demonstração da interface.

---

Paulo Henrique · [GitHub](https://github.com/Bypaulohx)
