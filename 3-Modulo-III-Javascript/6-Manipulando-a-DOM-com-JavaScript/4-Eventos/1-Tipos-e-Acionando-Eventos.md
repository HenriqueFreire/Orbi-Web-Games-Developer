# Tipos e acionando eventos

- **Duração:** `04:31`
- **Instrutora:** Stephany Nusch
- **Curso:** Manipulando a D.O.M. com JavaScript — Aula 4

## O que são eventos?
Qualquer ação do usuário na página web:
- **Mouse:** `mouseover`, `mouseout`
- **Clique:** `click`, `dblclick`
- **Atualização:** `change`, `load`

## Como escutar eventos
```js
const botao = document.getElementById('meu-botao');
botao.addEventListener('click', minhaFuncao);
```
