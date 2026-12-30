# O objeto `Error`

- **Duração:** `03:52`
- **Instrutora:** Stephany Nusch
- **Curso:** Debugging e Error Handling com JavaScript — Aula 3

## Anatomia
```js
new Error(message, fileName, lineNumber);
```
- Todos os parâmetros são opcionais.
- **`fileName`** e **`lineNumber`** não são padrão em todos os navegadores — na prática usa-se principalmente **`message`**.

## Exemplo
```js
const meuErro = new Error('Mensagem inválida');
meuErro.name = 'InvalidMessage';
throw meuErro;
```
