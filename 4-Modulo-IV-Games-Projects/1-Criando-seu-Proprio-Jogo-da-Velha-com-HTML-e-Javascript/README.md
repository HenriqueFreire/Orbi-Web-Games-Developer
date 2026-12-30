# Criando seu Próprio Jogo da Velha com HTML e Javascript

- **Tipo:** Projeto prático (Front-End)
- **Instrutor:** Vitor Ruschoni (PicPay)
- **Nível:** Intermediário
- **Carga horária:** 4 h na trilha (5 h no laboratório)
- **Skills:** HTML, CSS, JavaScript, Git
- **Status na plataforma:** Em andamento (0/1)
- **Repositório de referência:** [ruschoni02/jogo-da-velha](https://github.com/ruschoni02/jogo-da-velha)

Implementação do clássico Jogo da Velha utilizando HTML, CSS e JavaScript.

## Aulas do projeto

1. Como usar os desafios de projetos para criar seu portfólio (03:38)
2. Parte 1 (04:54) — estrutura HTML
3. Parte 2 (09:26) — estilização CSS
4. Parte 3 (14:08) — seleção de quadrados
5. Parte 4 (06:33) — alternância de jogador
6. Parte 5 (05:16) — verificação de vencedor
7. Parte 6 (07:22) — destaque da sequência vencedora
8. Parte 7 (09:59) — bloqueio após vitória e empate
9. Parte 8 (11:35) — reinício da partida
10. Objetivo do Projeto ([repositório de referência](https://github.com/ruschoni02/jogo-da-velha))

## Como executar

Abra o arquivo `index.html` diretamente no navegador (não há dependências externas).

## Arquivos implementados

- `index.html`: tabuleiro 3×3 acessível (`button` com `aria-label`), indicadores de jogador/vencedor e botão **Reiniciar**.
- `estilo.css`: layout centralizado, tabuleiro responsivo e destaque visual (`.vencedor`) para a sequência ganhadora.
- `velha.js`: alternância `X`/`O`, validação das 8 combinações de vitória, detecção de empate (*deu velha*) e reinício da partida.
