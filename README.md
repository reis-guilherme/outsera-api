<h1 align="center">Automação API ReqRes</h1>

<h1 align="center">
    <a href="https://nodejs.org/">🔗 Node.js</a>
    <a href="https://www.cypress.io/">🔗 Cypress</a>
    <a href="https://github.com/bahmutov/cypress-plugin-api">🔗 Cypress Plugin API</a>
    <a href="https://fakerjs.dev/">🔗 Faker</a>
    <a href="https://allurereport.org/">🔗 Allure Report</a>
</h1>

<p align="center">🚀 Projeto de automação de testes de API utilizando Cypress.</p>

---

# Começando

Para executar o projeto, será necessário instalar os seguintes programas:

- [Node.js](https://nodejs.org/) - Necessário para executar o projeto
- [Git](https://git-scm.com/) - Necessário para versionamento do projeto
- [Visual Studio Code](https://code.visualstudio.com/) - IDE recomendada

---

# Instalação

Clone o projeto:

```bash
git clone https://github.com/reis-guilherme/outsera-api.git
```

Acesse a pasta do projeto:
```bash
cd outsera-api
```

Instale as dependências:
```bash
npm install
```
---
# Variáveis de Ambiente

Crie um arquivo .env na raiz do projeto:

```bash
API_KEY=seu_token_api
```

O projeto utiliza dotenv para leitura das variáveis de ambiente.

# Execução dos Testes

Para executar os testes em modo headless:

```bash
npx cypress run
```

Para executar em modo interativo:

```bash
npx cypress open
```

## Estrutua do projeto

```bash
outsera-api
├── .github
│   └── workflows           # Pipeline CI
├── cypress
│   ├── e2e                 # Cenários de testes
│   ├── schemas             # Schemas JSON para validação de contrato
│   └── support             # Configurações e comandos Cypress
├── allure-results          # Resultados de execução
├── cypress.config.js       # Configuração do Cypress
├── package.json
└── README.md
```

## Allure Report

O projeto utiliza Allure Report para geração de relatórios de execução dos testes.

```bash
# Para executar os testes:
$ npx cypress run

# Após executar os testes: 
$ npx allure generate allure-results --clean

# Para visualizar o relatório execute:
$ npx allure open
```

