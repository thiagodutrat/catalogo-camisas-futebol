# Catálogo de Camisas de Futebol

Projeto de front-end que simula o catálogo digital de um vendedor de camisas de time. O catálogo reúne modelos de exemplo para que o visitante possa pesquisar, comparar tamanhos e montar um pedido em uma sacola.

## Como experimentar

Com Python 3 instalado, execute na pasta do projeto:

```sh
python3 -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000). O projeto usa HTML, CSS e JavaScript, sem etapa de build. As fontes, os ícones e a consulta de câmbio usam serviços externos.

1. Use a busca pelo nome do time ou escolha uma categoria.
2. Abra uma camisa para conferir o modelo, o preço e os tamanhos disponíveis.
3. Escolha um tamanho e adicione o item à sacola. Na sacola, ajuste quantidades e confira o total.
4. Use a opção de pedido pelo WhatsApp para ver a mensagem montada com os itens. Na demonstração, ela é exibida na tela e fica sem destinatário.

## Modo de edição local

Na página inicial, clique em **Acesso Admin** e use o código público `demo`. O modo de edição permite cadastrar e alterar camisas, preços, tamanhos, estoque e mídias, além de personalizar a aparência do catálogo. As alterações ficam no navegador. Para explorar a visão de cliente, abra a página com `?mode=client`.

O código `demo` serve para apresentar o editor. Uma instalação comercial precisaria de autenticação real e regras de acesso no servidor. O Firebase está sem configuração e a demonstração trabalha com dados fictícios, sem pagamentos ou gestão de pedidos reais.

## Organização dos arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Estrutura da página, campos de busca e modais. |
| [css/styles.css](css/styles.css) | Layout responsivo, temas e animações. |
| [js/config.js](js/config.js) | Configuração da demonstração, armazenamento e metadados. |
| [js/catalogo.js](js/catalogo.js) | Dados de exemplo, filtros, detalhes, sacola, editor e persistência. |
| [js/login.js](js/login.js) | Acesso ao editor de demonstração e integração opcional com autenticação. |
| [js/splash.js](js/splash.js) | Registra o início da tela de carregamento. |

As alterações do editor são guardadas no IndexedDB e a sacola usa o armazenamento local do navegador. Cores ilustrativas substituem as fotos nos modelos de exemplo.
