# Crie containers personalizados para o seu site

- **Duração:** `07:19`
- **Instrutor:** Rafael Galleani
- **Curso:** Construindo páginas para internet com Bootstrap — Aula 3

## `container` vs `container-fluid`
- **`.container`:** cria um bloco centralizado com **margens laterais automáticas** (ótimo para conteúdo focado no centro da página).
- **`.container-fluid`:** ocupa **100% da largura da tela** (ideal para seções coloridas/faixas que atravessam toda a página).

## Utilitários e `margin` vs `padding`
- **`.text-center`:** classe pronta do Bootstrap para centralizar texto.
- **`margin-top`:** cria espaçamento **externo** (deixa uma faixa branca entre a seção e a anterior quando há `background-color`).
- **`padding-top`:** cria espaçamento **interno**, estendendo o fundo colorido até o topo sem quebrar o visual da seção.

```html
<section id="quem-somos">
  <div class="container-fluid quem-somos text-center margin">
    <h3>Quem somos</h3>
  </div>
</section>
```
