# Aprenda a utilizar o Bootstrap na sua página WEB

- **Duração:** `14:13`
- **Instrutor:** Rafael Galleani
- **Curso:** Construindo páginas para internet com Bootstrap — Aula 2

## Estrutura inicial do projeto
```html
<!DOCTYPE html>
<html lang="pt-br">
  <head>
    <meta charset="utf-8">
    <title>Minha página</title>
    <link rel="stylesheet" type="text/css" href="bootstrap/css/bootstrap.min.css">
    <link rel="stylesheet" type="text/css" href="css/style.css">
  </head>
  <body>
    <!-- Conteúdo -->
  </body>
</html>
```
- **`<meta charset="utf-8">`:** evita problemas com acentuação.
- Importe **primeiro** o `bootstrap.min.css` e **depois** o seu `css/style.css` (para permitir sobrescrever estilos quando necessário).

## Componentes e `navbar`
- Na documentação oficial do Bootstrap (*Documentation → Components*), há diversos componentes prontos (ex.: botões `btn btn-primary`, barras de navegação).
- Estrutura básica de uma barra de navegação responsiva:
```html
<nav class="navbar navbar-expand-lg navbar-light">
  <a class="navbar-brand" href="#">
    <img src="img/logo.png" alt="Logo">
  </a>
</nav>
```
