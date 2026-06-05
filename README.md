# ServeRest — QA 5X Technical Challenge

Suíte de testes automatizados para a aplicação [ServeRest](https://serverest.dev/), cobrindo **testes de API** e **E2E no frontend** ([front.serverest.dev](https://front.serverest.dev/)).

## Stack

| Camada | Tecnologia |
|--------|------------|
| Linguagem | TypeScript |
| Framework | [Cypress](https://www.cypress.io/) |
| Padrões | Page Object Model, factory de dados, cliente HTTP (`cy.request`) |

## Estrutura do projeto

```
serverest-qa-challenge/
├── cypress/
│   ├── api/              # Cenários de API (cy.request)
│   ├── e2e/              # Cenários end-to-end
│   └── support/
│       ├── api/          # ServerestApi
│       ├── pages/        # Page Objects
│       └── helpers/      # Geração de dados de teste
├── cypress.config.ts
└── package.json
```

## Cenários cobertos

### API (7 cenários)

- Cadastro de usuário com sucesso
- Rejeição de e-mail duplicado
- Login com credenciais válidas (token Bearer)
- Login com credenciais inválidas (401)
- Listagem de produtos
- Cadastro de produto por administrador autenticado
- Bloqueio de cadastro de produto sem token

### E2E (6 cenários)

- Cadastro de usuário e redirecionamento para `/home`
- E-mail duplicado no cadastro
- Login com usuário existente
- Mensagem de erro em credenciais inválidas
- Navegação da tela de login para cadastro
- Login de administrador e acesso a `/admin/home`

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm 9+

## Instalação

```bash
git clone https://github.com/SEU_USUARIO/serverest-qa-challenge.git
cd serverest-qa-challenge
npm install
```

Em redes corporativas com proxy/inspeção SSL, pode ser necessário:

```bash
set NODE_TLS_REJECT_UNAUTHORIZED=0
npm install
```

Isso só afeta o download do binário do Cypress durante a instalação; os testes já tratam SSL via `cypress.config.ts`.

## Executar os testes

```bash
# Toda a suíte (API + E2E)
npm test

# Somente API
npm run test:api

# Somente E2E (abre o navegador em modo headless)
npm run test:e2e

# Modo interativo (Cypress Test Runner)
npm run test:open

# Abrir apenas specs de API ou E2E
npm run test:api:open
npm run test:e2e:open
```

## Variáveis de ambiente (opcional)

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `API_BASE_URL` | `https://serverest.dev` | Base URL da API (`Cypress.env('apiUrl')`) |
| `FRONT_BASE_URL` | `https://front.serverest.dev` | Base URL do frontend (`baseUrl` no Cypress) |
| `IGNORE_SSL_ERRORS` | habilitado | Defina `false` para exigir certificados SSL válidos |

Exemplo:

```bash
set API_BASE_URL=https://serverest.dev
set FRONT_BASE_URL=https://front.serverest.dev
npm test
```

## CI

O workflow em `.github/workflows/tests.yml` executa a suíte em cada push/PR no GitHub Actions.

## Referências

- [ServeRest API (Swagger)](https://serverest.dev/)
- [ServeRest Frontend](https://front.serverest.dev/)
- [Documentação Cypress](https://docs.cypress.io/)
