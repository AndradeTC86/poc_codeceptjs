# POC CodeceptJS

# Automação E2E Utilizando o framework CodeceptJS

Esse é um repositório de automação de testes, desenvolvido para trabalhar com o framework CodeceptJS (helper Puppeteer).

## Table of Contents

1. [Objetivo](#objetivo)
2. [Estrutura do projeto](#estrutura-do-projeto)
5. [Setup inicial](#setup-inicial)
6. [Executando Automação](#executando-automação)

## Objetivo

O objetivo desse projeto é criar uma automação do site https://www.saucedemo.com/, utilizando [CodeceptJS](https://codecept.io/) (com o helper [Puppeteer](https://pptr.dev/)) como framework de testes em combinação com a linguagem de programação Javascript, com a finalidade de comparar com os frameworks de teste Playwright, Cypress e Selenium como complemento do que foi analisado no Trabalho de Conclusão de Curso da Especialização em Testes Ágeis da faculdade CESAR School.

## Estrutura do projeto

```
|--- fixtures              
|--- page_objects          
|--- tests                 
|--- utils                 
|--- output                
|--- codecept.conf.js
|--- steps_file.js         
|--- package-lock.json
|--- package.json
```

## Executando os testes

### Setup inicial

1. Esse projeto necessita do node.js. Para instalar, execute `npm install node` ou faça o download pelo site [Node](https://nodejs.org/en/download/)
2. Execute o comando `npm install` para instalar as dependências

### Executando Automação

- Execute um dos comandos abaixo para executar os testes.
  Exemplos:
- Para executar todos os testes em formato headed, execute `npm test`
- Para executar todos os testes em formato headless, execute `HEADLESS=true npx codeceptjs run --steps` (no PowerShell: `$env:HEADLESS='true'; npx codeceptjs run --steps`)
- Para executar apenas uma suíte, execute `npx codeceptjs run tests/login_test.js --steps`
<p>
