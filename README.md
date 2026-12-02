# pokeapi-ionic

Aplicativo mobile desenvolvido com Ionic e Angular que consulta a PokéAPI e apresenta Pokémon aleatórios em duas telas independentes.

## Tecnologias Utilizadas

- **Ionic 7** - Framework UI para aplicações mobile
- **Angular** - Framework JavaScript
- **TypeScript** - Linguagem de programação
- **HttpClientModule** - Para chamadas à API
- **PokéAPI** - API pública de Pokémon

## Funcionalidades

- Tela "Pokémon Aleatório" - Exibe um Pokémon aleatório com imagem, nome, peso e altura
- Tela "Outro Pokémon Aleatório" - Tela independente também com Pokémon aleatório
- Estado de carregamento e tratamento de erros
- Conversão automática do peso de hectogramas para quilogramas

## Requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Ionic CLI

## Instalação

```bash
# Clone o repositório
git clone https://github.com/matheush0782/pokeapi-ionic.git

# Navegue até o diretório
cd pokeapi-ionic

# Instale as dependências
npm install

# Execute a aplicação
ionic serve
```

## Estrutura do Projeto

```
pokeapi-ionic/
├── src/
│   ├── app/
│   │   ├── pokemon-aleatorio/     # Tela principal de Pokémon aleatório
│   │   ├── outro-pokemon/         # Tela secundária de Pokémon aleatório
│   │   ├── app.component.ts       # Componente raiz
│   │   ├── app-routing.module.ts  # Configuração de rotas
│   │   └── app.module.ts          # Módulo principal
│   ├── environments/              # Configurações de ambiente
│   ├── services/                  # Serviços
│   │   ├── pokemon.service.ts     # Service para chamadas à PokéAPI
│   │   └── pokemon.model.ts       # Modelo de dados
│   └── assets/                    # Assets estáticos
├── angular.json
├── ionic.config.json
├── package.json
└── README.md
```

## API PokéAPI

O aplicativo utiliza a [PokéAPI](https://pokeapi.co/) para buscar informações sobre os Pokémon.

Endpoint utilizado:
```
GET https://pokeapi.co/api/v2/pokemon/{id}
```

## License

MIT
