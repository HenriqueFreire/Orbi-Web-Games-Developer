# Tomadas de decisões e expressões

- **Duração:** `30:28`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 1

## 1. Tipos de expressões

### Expressões aritméticas
Utilizam operadores matemáticos envolvendo constantes e variáveis:
- Soma (`+`), subtração (`-`), multiplicação (`*`), divisão (`/`).
- Exemplo: `a = 2`, `b = a + 3` (`5`), `c = a + b` (`7`).

### Expressões literais
Manipulam textos (cadeias de caracteres / `caractere`), como nomes, endereços ou números de cartão (armazenados como texto quando contêm pontos, traços ou zeros à esquerda).

### Expressões relacionais
Comparam valores e retornam sempre um resultado **lógico** (`verdadeiro` ou `falso`):
- Maior (`>`), menor (`<`), maior ou igual (`>=`), menor ou igual (`<=`)
- Igualdade (`==`) — **atenção:** apenas um `=` faz *atribuição*
- Diferente (`!=` ou `<>`, conforme a ferramenta/linguagem)

## 2. Tomadas de decisão
Usadas para escolher caminhos diferentes no algoritmo com base em uma condição (`verdadeiro` / `falso`).

### Exemplos práticos no Flowgorithm
1. **Compra com cartão de crédito:**
   - Variáveis: `cliente` (`caractere`), `cartao` (`lógico`), `numero` (`caractere`).
   - Se `cartao == verdadeiro` → solicita o número do cartão e conclui a compra.
   - Caso contrário → informa que não é possível prosseguir sem cartão.
2. **Aprovação do aluno por média:**
   - Calcula `media = (nota1 + nota2 + nota3 + nota4) / 4`.
   - Se `media >= 7` → *"Parabéns, você foi aprovado!"*
   - Senão → *"Infelizmente você foi reprovado."*

## Exercício proposto na aula
Calcular a **média de vendas** de um vendedor em 4 meses (`janeiro`, `fevereiro`, `março`, `abril`):
- Se `media >= 5000` → exibir abono de **10%**.
- Se `media < 5000` → exibir abono de **3%**.
