# Atividade prática — Validação de arrays

- **Duração:** `12:55`
- **Instrutora:** Stephany Nusch
- **Curso:** Debugging e Error Handling com JavaScript — Aula 3

## Enunciado
Criar uma função que receba um `array` e um `number` e retorne o array caso o tamanho corresponda ao número informado. Caso contrário, lance erros específicos:

1. Se os parâmetros **não forem enviados** → `ReferenceError`
2. Se `array` não for do tipo `'object'` → `TypeError`
3. Se `num` não for do tipo `'number'` → `TypeError`
4. Se `array.length !== num` → `RangeError`

Usar `try...catch` e filtrar cada tipo de erro com o operador **`instanceof`**.

Veja o código executável em [validaArray.js](./validaArray.js).
