# Crie lista de navegação com imagens em seu projeto

- **Duração:** `05:57`
- **Instrutor:** Rafael Galleani
- **Curso:** Construindo páginas para internet com Bootstrap — Aula 5

## Resumo
Criação da seção **Parceiros** (`<section id="parceiros">`) usando o grid responsivo de 12 colunas do Bootstrap (`3` colunas de tamanho `4`):

```html
<section id="parceiros">
  <div class="container-fluid text-center margin parceiros">
    <h3>Parceiros</h3>
    <div class="container">
      <div class="row">
        <div class="col-lg-4">
          <img src="img/logo.png" width="100%" alt="Parceiro 1">
        </div>
        <div class="col-lg-4">
          <img src="img/logo.png" width="100%" alt="Parceiro 2">
        </div>
        <div class="col-lg-4">
          <img src="img/logo.png" width="100%" alt="Parceiro 3">
        </div>
      </div>
    </div>
  </div>
</section>
```

- **Breakpoints de coluna:** `col-sm-*` (pequeno), `col-md-*` (médio) e `col-lg-*` (grande) permitem controlar quantas colunas aparecem lado a lado em cada tamanho de tela.
- Usar **`width="100%"`** nas imagens garante que elas se ajustem à coluna sem cortar nas bordas.
