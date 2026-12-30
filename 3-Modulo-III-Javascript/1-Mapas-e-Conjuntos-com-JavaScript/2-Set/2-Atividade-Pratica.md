# Atividade prática — Map e Set

- **Duração:** `06:03`
- **Instrutora:** Stephany Nusch
- **Curso:** Mapas e Conjuntos com JavaScript — Aula 2

## Atividade 1 — `getAdmins(map)`
Recebe um `Map` com `nome → papel` e retorna um array contendo apenas os nomes com papel `'Admin'`, usando `for...of` com desestruturação `[key, value]`.

## Atividade 2 — `valoresUnicos(arr)`
Recebe um array com valores repetidos e retorna **um novo array** apenas com valores únicos, usando `new Set(arr)` + operador **spread (`...`)**:

```js
return [...mySet];
```

> **Pegadinha:** retornar `[mySet]` colocaria o `Set` *dentro* de um array de 1 posição. É preciso usar **`[...mySet]`** para espalhar os elementos no novo array!

Veja o código executável em [script.js](./script.js).
