# Aprendendo fluxograma, variáveis e constantes

- **Duração:** `24:00`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 1

## 1. Fluxograma
Ferramenta para **representar graficamente um algoritmo** — mostra de forma visual a sequência lógica e coerente do fluxo de dados:

- **Início** e **Fim** demarcados por blocos próprios;
- **Setas** indicando o sentido do fluxo;
- **Entrada de dados** (valores digitados pelo usuário);
- **Processamento** (cálculos e atribuições);
- **Saída** (resultado exibido na tela).

Também funciona como **documentação esquemática** dos passos necessários para resolver um problema.

## 2. Variáveis e Constantes
- **Variável:** espaço nomeado na memória do computador usado para armazenar um valor que **pode mudar** durante a execução do programa (ex.: `nota1`, `nota2`, `nota3`, `nota4`, `media`).
- **Constante:** espaço na memória cujo valor permanece **fixo/inalterado** durante a execução.
- **Tipos de dados:** definem que espécie de informação será armazenada (números inteiros, reais/decimais, texto etc.).

### Exemplo em pseudocódigo — média de 4 notas
```text
início
  declare nota1, nota2, nota3, nota4, media: número
  leia nota1
  leia nota2
  leia nota3
  leia nota4
  media = (nota1 + nota2 + nota3 + nota4) / 4
  escreva "Sua média é: " + media
fim
```

## 3. Prática com Flowgorithm
A aula demonstra a montagem do fluxograma da média de 4 notas usando a ferramenta **Flowgorithm**:
1. Bloco de **declaração** das variáveis (`nota1`, `nota2`, `nota3`, `nota4`, `media`).
2. Blocos de **entrada** para cada nota.
3. Bloco de **atribuição/processamento** calculando `(nota1 + nota2 + nota3 + nota4) / 4`.
4. Bloco de **saída** exibindo o resultado ao usuário.
