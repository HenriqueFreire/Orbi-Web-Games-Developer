# Trabalhando com estilos

- **Duração:** `05:05`
- **Instrutora:** Stephany Nusch
- **Curso:** Manipulando a D.O.M. com JavaScript — Aula 3

## `element.classList`
Permite manipular as classes CSS de um elemento diretamente pelo JavaScript:
- `el.classList.add('novo-estilo')` — adiciona uma classe;
- `el.classList.remove('classe')` — remove uma classe;
- `el.classList.toggle('dark-mode')` — **alterna** (adiciona se não existir, remove se já existir);
- `el.classList.contains('dark-mode')` — verifica se a classe está aplicada.

Também é possível alterar estilos inline via `el.style.propriedade = 'valor'`, mas preferir **classes CSS** mantém o código mais organizado.
