# Aprenda como utilizar uma estrutura de repetição

- **Duração:** `11:52`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 2

## Resumo
Estruturas de repetição (*loops*), junto com tomadas de decisão, representam a maior parte da lógica de programação do dia a dia.

Uma **estrutura de repetição** permite executar **mais de uma vez** o mesmo comando (ou conjunto de comandos) de acordo com uma **condição** ou **contador** (ex.: gerar um relatório com 5.000 clientes sem repetir o código 5.000 vezes).

## Como funciona o laço `enquanto`
1. Declarar as variáveis (ex.: `numero = 1`, `limite = 10`).
2. Avaliar a condição: `enquanto (numero <= limite)`.
3. **Se verdadeiro:** executar o bloco (ex.: exibir `"Contagem atual: " & numero`) e **incrementar o contador** (`numero = numero + 1`).
4. **Se falso:** sair do laço e encerrar o programa.

> **Atenção ao loop infinito:** se você esquecer de atualizar o contador (`numero = numero + 1`), a condição será sempre verdadeira e o programa nunca para!

### Variações mostradas na aula
- Mudar o `limite` (ex.: para `20`) altera até onde vai a contagem.
- Mudar o incremento (ex.: `numero = numero + 2`) permite contar de 2 em 2 (números pares começando em `0`, ou ímpares começando em `1`).

## Desafio proposto e resolvido — Tabuada do 9
Com `numero` iniciando em `0` e `limite = 10`:
- Enquanto `numero <= limite`:
  - Exibir `"9 x " & numero & " = " & (9 * numero)`
  - Incrementar `numero = numero + 1`
