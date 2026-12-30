# Estrutura, Métodos e Set vs Array

- **Duração:** `02:09`
- **Instrutora:** Stephany Nusch
- **Curso:** Mapas e Conjuntos com JavaScript — Aula 2

## O que é um `Set`?
Uma estrutura que armazena **valores únicos** — elementos repetidos são automaticamente ignorados.

```js
const mySet = new Set();

mySet.add(1);
mySet.add(5);
mySet.has(1);    // true
mySet.delete(5); // remove
```

## `Set` vs `Array`
| Aspecto | `Set` | `Array` |
|---|---|---|
| **Valores duplicados** | **Não permite** | Permite |
| **Tamanho** | `.size` | `.length` |
| **Operações** | Mais limitado (`add`, `has`, `delete`, `clear`) | Muitos métodos (`map`, `filter`, `push`, `pop`...) |
