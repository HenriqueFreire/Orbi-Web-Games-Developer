# O que são APIs e Fetch

- **Duração:** `03:39`
- **Instrutora:** Stephany Nusch
- **Curso:** Fundamentos de JavaScript Assíncrono — Aula 2

## API e JSON
- **API (*Application Programming Interface*):** intermediária que permite que o front-end (ou outros sistemas) acesse dados e serviços do back-end por meio de **URLs**.
- **JSON (*JavaScript Object Notation*):** formato leve de texto (`chave: valor`) amplamente usado nas respostas e envios de APIs.

## Método `fetch()`
Realiza requisições HTTP e retorna uma **`Promise`**:
```js
fetch(url, options)
  .then((response) => response.json())
  .then((json) => console.log(json))
  .catch((err) => console.log(err.message));
```
