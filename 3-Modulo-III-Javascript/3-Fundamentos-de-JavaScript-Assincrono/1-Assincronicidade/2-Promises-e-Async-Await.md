# Definição, Promises e Async/Await

- **Duração:** `08:20`
- **Instrutora:** Stephany Nusch
- **Curso:** Fundamentos de JavaScript Assíncrono — Aula 1

## Assíncrono vs Síncrono
- Por padrão, o JavaScript executa de forma **síncrona** (uma instrução após a outra).
- No modelo **assíncrono**, uma operação pode aguardar um resultado (ex.: requisição a uma API ou timer) **sem travar** o restante do código.

## Promises
Objeto que representa o resultado futuro de uma operação assíncrona, com 3 estados:
- **Pending** (pendente)
- **Fulfilled** (resolvida com sucesso)
- **Rejected** (rejeitada com erro)

## `async` / `await`
Sintaxe mais legível para trabalhar com Promises (combinada com `try...catch` para erros):
```js
async function resolvePromise() {
  const myPromise = new Promise((resolve) => {
    setTimeout(() => resolve('Resolvida!'), 500);
  });
  const result = await myPromise;
  return result;
}
```
Veja o exemplo executável em [exemplo-promises.js](./exemplo-promises.js).
