# O que é, Sintaxe e `map` vs `forEach`

- **Duração:** `06:02`
- **Instrutora:** Stephany Nusch
- **Curso:** Manipulando Arrays no Javascript com Map, Filter e Reduce — Aula 1

## O que faz o `map`?
Executa uma função de callback em **cada item** do array e retorna um **novo array** com os resultados — **sem modificar o array original**.

```js
array.map(callback, thisArg);
```

## `map` vs `forEach`
- **`map`:** **retorna um novo array** transformado.
- **`forEach`:** apenas percorre o array (retorna `undefined`); para montar uma nova lista você precisaria usar uma variável auxiliar.
