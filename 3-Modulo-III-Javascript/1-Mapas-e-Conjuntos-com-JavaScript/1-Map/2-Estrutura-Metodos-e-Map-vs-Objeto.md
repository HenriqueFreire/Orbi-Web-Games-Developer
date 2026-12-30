# Estrutura, Métodos e Map vs Objeto

- **Duração:** `03:20`
- **Instrutora:** Stephany Nusch
- **Curso:** Mapas e Conjuntos com JavaScript — Aula 1

## O que é um `Map`?
Uma coleção de pares **chave → valor** que pode ser percorrida diretamente com `for...of`:

```js
const myMap = new Map();

myMap.set('apple', 'fruit'); // adiciona
myMap.get('apple');          // "fruit" (consulta)
myMap.delete('apple');       // remove
myMap.get('apple');          // undefined
```

## `Map` vs `Object`
| Aspecto | `Map` | `Object` |
|---|---|---|
| **Chaves** | Qualquer tipo (string, número, objeto...) | Apenas strings / symbols |
| **Tamanho** | Propriedade `.size` pronta | Precisa iterar (ex.: `Object.keys().length`) |
| **Iteração** | Direta e simples (`for...of`) | Menos direta |
| **Quando usar** | Quando as chaves são desconhecidas ou os valores têm o mesmo tipo | Quando as chaves são conhecidas |
