# Protótipos e Classes em JavaScript

- **Duração:** `07:36`
- **Instrutora:** Stephany Nusch
- **Curso:** Orientação a Objetos com JavaScript — Aula 2

## Protótipos e cadeia de protótipos
- No JavaScript, **todos os objetos herdam propriedades e métodos de um protótipo (`Prototype`)**.
- Quando você chama um método em um objeto (ex.: `.toString()` ou `.hasOwnProperty()`), se ele não existir no objeto atual, o JS sobe pela **cadeia de protótipos** até chegar em `Object.prototype`.

## Classes (ES6)
- Sintaxe mais clara (`class`, `constructor`, `extends`, `super`, `get`/`set`) que continua funcionando sobre protótipos por baixo dos panos.
