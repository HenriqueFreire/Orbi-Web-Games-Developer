# Aprenda sobre o framework Bootstrap

- **Duração:** `09:21`
- **Instrutor:** Rafael Galleani
- **Curso:** Construindo páginas para internet com Bootstrap — Aula 1

## O que é o Bootstrap?
Framework front-end para desenvolvimento de **sites responsivos** (que se adaptam bem a desktop, tablet e celular) com uma vasta biblioteca de componentes e classes CSS prontas, agilizando muito a criação de interfaces.

## Sistema de Grid (12 colunas)
O Bootstrap divide a largura da tela em **12 colunas**, organizadas sempre na hierarquia:
```html
<div class="container">
  <div class="row">
    <div class="col-lg-4">Coluna 1 (4/12)</div>
    <div class="col-lg-4">Coluna 2 (4/12)</div>
    <div class="col-lg-4">Coluna 3 (4/12)</div>
  </div>
</div>
```
- Você pode combinar as colunas como quiser (ex.: `6 + 6`, `4 + 4 + 4`, `3 + 9`), somando **12**.

## Arquivo `.css` vs `.min.css` (minificação)
- **`bootstrap.css`:** formatado/indentado para leitura humana (maior tamanho).
- **`bootstrap.min.css`:** mesmo conteúdo, mas **minificado** (sem espaços ou quebras de linha) — arquivo menor e carregamento mais rápido na página.

## Preparação do ambiente
- Criar o repositório no GitHub e clonar localmente (`git clone`).
- Abrir a pasta no **VS Code**.
- Baixar os arquivos compilados do Bootstrap e manter o **`bootstrap.min.css`** dentro da pasta CSS do projeto.
