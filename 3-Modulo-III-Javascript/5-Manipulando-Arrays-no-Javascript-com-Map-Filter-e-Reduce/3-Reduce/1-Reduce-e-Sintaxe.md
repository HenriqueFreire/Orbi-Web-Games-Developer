# Reduce e Sintaxe

- **Duração:** `05:09`
- **Instrutora:** Stephany Nusch
- **Curso:** Manipulando Arrays no Javascript com Map, Filter e Reduce — Aula 3

## O que faz o `reduce`?
Diferente de `map` e `filter`, **não retorna necessariamente outro array**: ele percorre todos os elementos acumulando um **único valor final** (número, string, objeto ou outro array).

```js
array.reduce((prev, current, index, array) => {
  // retorna o próximo valor do acumulador
}, initialValue);
```
- `initialValue` é opcional, mas muito útil para definir o valor de partida do acumulador.
