# Throw, Try/Catch e Finally

- **Duração:** `07:01`
- **Instrutora:** Stephany Nusch
- **Curso:** Debugging e Error Handling com JavaScript — Aula 2

## `return` vs `throw`
- **`return "String inválida"`:** apenas devolve uma **string comum** (não interrompe como erro nem gera *stack trace*).
- **`throw "String inválida"`:** **lança um erro real** que pode ser capturado e tratado por quem chamou a função.

## `try...catch...finally`
```js
try {
  // código que pode lançar um erro
} catch (err) {
  // tratamento do erro capturado
} finally {
  // sempre executa, havendo erro ou não
}
```
