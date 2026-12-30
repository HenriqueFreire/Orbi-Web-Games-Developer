# Aprenda a utilizar desvios condicionais e boas práticas em programação

- **Duração:** `23:55`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 2

## 1. Desvio condicional `se` / `senao`
Executa blocos diferentes conforme uma condição lógica (`verdadeiro` ou `falso`).

- **Palavras reservadas** (como `se`, `escreva`, `leia`) têm função própria na linguagem e **não podem** ser usadas como nomes de variáveis.
- Para comparar igualdade usa-se `==` (dois iguais); um único `=` faz atribuição.
- **`\n`** dentro de uma string gera uma **quebra de linha** na saída.

```portugol
se (media >= 7) {
    escreva("\nParabéns! Você foi aprovado.")
} senao {
    escreva("\nInfelizmente você foi reprovado.")
}
```

## 2. Boas práticas — Comentários (`//`)
Comentários são ignorados na execução e servem para explicar o código para outras pessoas da equipe (e para você mesmo no futuro):
- Cabeçalho do algoritmo (função e autor);
- Explicação de regras de negócio e decisões importantes.

```portugol
// Função do algoritmo: calcular a média aritmética
// Autor: <seu nome>
```

## 3. Desvio condicional `escolha` / `caso`
Mais limpo e legível do que vários `se` encadeados quando há um menu de opções fixas:

```portugol
escolha (menu)
{
    caso 1:
        escreva("OK! Abrir Netflix")
        pare
    caso 2:
        escreva("OK! Abrir Amazon Prime")
        pare
    caso 3:
        escreva("OK! Abrir HBO GO")
        pare
    caso 4:
        escreva("Saindo do menu...")
        pare
    caso contrario:
        escreva("Escolha uma opção de 1 a 4")
}
```

> Use `pare` ao final de cada `caso` para evitar a execução acidental dos casos seguintes.
