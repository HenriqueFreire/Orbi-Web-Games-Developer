# Como utilizar a concatenação

- **Duração:** `12:37`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 1

## O que é concatenação?
**Concatenação** é a operação de **unir o conteúdo de duas ou mais strings** (sequências de caracteres) — ou combinar textos com valores de variáveis — em um **único resultado**.

Muito útil para exibir mensagens claras e personalizadas para o usuário final (ex.: `"O seu salário é: "` + variável `salario` → `"O seu salário é: 2500"`).

### Operadores conforme a linguagem/ferramenta
- `&` (e comercial) — usado no **Flowgorithm**
- `+` (mais) — muito comum em várias linguagens (ex.: JavaScript, Python, Java)
- `.` (ponto) — usado em algumas linguagens (ex.: PHP)

## Exemplo prático no Flowgorithm
Combinando texto fixo e variáveis `nome` (`caractere`), `sobrenome` (`caractere`) e `idade` (`inteiro`):

```text
"O seu nome é: " & nome & " e o seu sobrenome é: " & sobrenome & " e a sua idade é: " & idade
```

> **Dica:** lembre-se de incluir **espaços em branco** dentro das aspas quando necessário, para que as palavras e os valores das variáveis não fiquem colados na saída.

## Exercício proposto na aula
Adaptar o algoritmo da **média de 4 notas** para:
1. Perguntar o **nome do aluno**;
2. Receber as **4 notas** e calcular a média;
3. Exibir a saída concatenada: `"O seu nome é: <nome> e a sua média é: <media>"`.
