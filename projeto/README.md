Escolhi usar o padrão MVC porque ele é fácil de entender e deixa o código mais organizado.
No MVC, o **Model** é onde ficam os dados, a **View** é responsável por mostrar as informações, e o **Controller** faz a comunicação entre eles.

Esse tipo de separação ajuda bastante na hora de manter o projeto, porque cada parte tem sua função bem definida.
No meu exemplo, eu criei um **Produto**, e o Controller pega esse produto e manda suas informações para a View, que exibe tudo no console.

## Estrutura do projeto

```
src/
 ├── model/
 │     Produto.ts
 ├── view/
 │     ProdutoView.ts
 ├── controller/
 │     ProdutoController.ts
 └── index.ts
package.json
tsconfig.json
README.md
```

## Como instalar

1. Abra a pasta no VS Code.
2. No terminal, rode:
```bash
npm install
npm init -y
npm install @faker-js/faker
npm install typescript ts-node --save-dev
npx tsc --init
```

## Como executar (modo desenvolvimento)

npx ts-node src/index.ts
```

## O que o exemplo faz

O programa cria um produto com nome e preço, o controller pede para a view mostrar as informações e a view imprime no console:

```
Produto: Mouse Gamer
Preço: 99.9
```

## Observação final

O projeto é simples para destacar como o padrão MVC separa responsabilidades. Você pode expandir adicionando mais models, views diferentes ou ligando a uma API/web.
