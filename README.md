# Pokémon Aleatório — Ionic + Angular

Aplicativo mobile desenvolvido com Ionic, Angular e TypeScript como atividade de revisão para a segunda avaliação de Mobile. O projeto utiliza a PokéAPI para consultar e apresentar informações de Pokémon aleatórios.

## Objetivo

Desenvolver um aplicativo com duas telas independentes, permitindo consultar Pokémon aleatórios por meio de uma API REST. Cada tela possui seu próprio botão de consulta e apresenta a imagem, o nome e o peso do Pokémon selecionado.

## Tecnologias utilizadas

- **Ionic 9** — Framework para desenvolvimento de aplicações mobile.
- **Angular 22.3** — Framework para construção da aplicação.
- **TypeScript 6** — Linguagem utilizada no desenvolvimento.
- **RxJS 7.8** — Utilizado no tratamento das requisições assíncronas.
- **HttpClient** — Responsável pela comunicação HTTP com a API.
- **PokéAPI** — API pública utilizada para obter os dados dos Pokémon.

## Funcionalidades

### Tela 1 — Pokémon Aleatório

- Botão "Buscar Pokémon".
- Sorteio de um ID aleatório entre 1 e 100.
- Consulta à PokéAPI utilizando o ID sorteado.
- Exibição da imagem, do nome e do peso do Pokémon.
- Conversão do peso de hectogramas para quilogramas.
- Indicação de carregamento durante a consulta.
- Mensagem amigável em caso de erro.

### Tela 2 — Outro Pokémon Aleatório

- Botão "Buscar Outro Pokémon".
- Sorteio independente de um ID entre 1 e 100.
- Consulta à mesma API.
- Exibição da imagem, do nome e do peso em quilogramas.
- Estado de carregamento e tratamento de erros independentes da primeira tela.

## API utilizada

O projeto utiliza a [PokéAPI](https://pokeapi.co/).

**Endpoint:**

```http
GET https://pokeapi.co/api/v2/pokemon/{id}
```

Exemplo de consulta:

```http
https://pokeapi.co/api/v2/pokemon/25
```

Os principais campos utilizados são:

- `name`: nome do Pokémon.
- `weight`: peso retornado em hectogramas.
- `sprites.front_default`: endereço da imagem do Pokémon.

O peso é convertido para quilogramas dividindo o valor retornado pela API por 10.

## Estrutura do projeto

```text
pokeapi-ionic/
├── src/
│   ├── app/
│   │   ├── pokemon-aleatorio/
│   │   │   ├── pokemon-aleatorio.page.ts
│   │   │   ├── pokemon-aleatorio.page.html
│   │   │   ├── pokemon-aleatorio.page.scss
│   │   │   └── pokemon-aleatorio.module.ts
│   │   ├── outro-pokemon/
│   │   │   ├── outro-pokemon.page.ts
│   │   │   ├── outro-pokemon.page.html
│   │   │   ├── outro-pokemon.page.scss
│   │   │   └── outro-pokemon.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.module.ts
│   │   └── app.component.ts
│   ├── services/
│   │   ├── pokemon.service.ts
│   │   └── pokemon.model.ts
│   ├── assets/
│   └── environments/
├── angular.json
├── ionic.config.json
├── package.json
├── package-lock.json
└── README.md
```

O projeto utiliza arquitetura baseada em NgModules, com separação entre páginas, rotas, serviço de comunicação com a API e modelo de dados.

## Requisitos

- Node.js compatível com Angular 22 (`^22.22.3`, `^24.15.0` ou `^26.0.0`).
- npm.
- Git.

## Instalação e execução

Clone o repositório utilizando a branch `dev`, que contém o código-fonte completo:

```bash
git clone -b dev https://github.com/matheush0782/pokeapi-ionic.git
```

Entre na pasta do projeto:

```bash
cd pokeapi-ionic
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm start
```

Após iniciar o servidor, acesse:

```text
http://localhost:4200
```

A segunda página também possui uma rota própria:

```text
http://localhost:4200/outro-pokemon
```

## Referências

- [PokéAPI — Documentação oficial](https://pokeapi.co/)
- [Ionic Framework — Documentação](https://ionicframework.com/docs)
- [Angular — Documentação oficial](https://angular.dev/)
