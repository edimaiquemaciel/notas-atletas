# 🏅 Sistema de Cálculo de Notas de Atletas

## 📋 Descrição do Projeto

Este projeto foi desenvolvido como parte do programa DEVstart e consiste em uma aplicação JavaScript que calcula a média válida das notas de atletas em uma competição de ginástica artística.

## 🎯 Objetivo

A aplicação recebe o nome e as notas de atletas avaliados por cinco jurados e calcula a média desconsiderando a maior e a menor nota, conforme as regras da competição.

## 📐 Regras da Competição

1. Cada jurado fornece uma nota de 1 a 10
2. A média é calculada com base nas três notas do meio
3. A maior e a menor nota são desconsideradas no cálculo

## 🔧 Funcionalidades

- Recebe uma matriz de objetos contendo nome e notas dos atletas
- Ordena as notas de cada atleta
- Remove a maior e menor nota
- Calcula a média das três notas restantes
- Exibe os resultados formatados no console

## 💻 Como Executar

### Pré-requisitos

- Node.js instalado na máquina (opcional, para executar via terminal)
- Navegador web com console JavaScript

### Opção 1: Executar no Node.js

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/notas-atletas.git

# Entre no diretório
cd notas-atletas

# Execute o arquivo
node notas-atletas.js
```

### Opção 2: Executar no Navegador

1. Abra o arquivo HTML em um navegador
2. Abra o Console do Desenvolvedor (F12)
3. Copie e cole o código do arquivo `notas-atletas.js`
4. Pressione Enter

### Opção 3: Testar no DEVstart

1. Abra qualquer atividade do DEVstart
2. Limpe o campo de digitação
3. Cole o código do projeto
4. Verifique a saída no console

## 📊 Exemplo de Saída

```
Atleta: Cesar Abascal 
Notas Obtidas: 10, 10, 9.34, 8.42, 7.88 
Média Válida: 9.25

Atleta: Fernando Puntel 
Notas Obtidas: 10, 10, 9.33, 8, 7 
Média Válida: 9.11

Atleta: Daiane Jelinsky 
Notas Obtidas: 10, 9.5, 9.5, 8, 7 
Média Válida: 9.00

Atleta: Bruno Castro 
Notas Obtidas: 10, 10, 10, 9.5, 9 
Média Válida: 9.83
```

## 🛠️ Tecnologias Utilizadas

- JavaScript (ES6+)

## 📚 Conceitos Aplicados

- Manipulação de arrays
- Objetos JavaScript
- Laços de repetição (`for`)
- Métodos de array: `sort()`, `slice()`, `reduce()`, `join()`
- Template strings
- Funções

## 🧮 Lógica Implementada

1. **Iteração**: Loop `for` percorre todos os atletas
2. **Ordenação**: Método `sort()` ordena as notas em ordem decrescente
3. **Seleção**: Método `slice(1,4)` remove a primeira (maior) e última (menor) nota
4. **Cálculo**: Método `reduce()` soma as notas válidas e divide pelo total
5. **Formatação**: Método `toFixed(2)` formata a média com duas casas decimais
6. **Exibição**: `console.log()` apresenta os resultados

## 📝 Estrutura do Código

```javascript
let atletas = [ /* Array de objetos com nome e notas */ ];

function obterMediaValida(){
    // Itera sobre cada atleta
    // Ordena as notas
    // Seleciona as três notas do meio
    // Calcula a média
    // Exibe o resultado
}

obterMediaValida();
```
