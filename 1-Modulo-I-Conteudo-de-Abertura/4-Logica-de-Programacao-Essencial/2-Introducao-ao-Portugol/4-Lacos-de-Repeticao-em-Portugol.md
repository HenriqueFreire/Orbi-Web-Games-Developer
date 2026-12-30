# Trabalhando com laços de repetição em Portugol

- **Duração:** `11:28`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 2

## Estrutura `faca ... enquanto` no Portugol Studio
Executa o bloco de comandos **pelo menos uma vez** e continua repetindo enquanto a condição for verdadeira.

- `contador++` equivale a `contador = contador + 1`.
- Sempre atualize o `contador` dentro do laço para evitar **loop infinito**.

## Exemplo prático — Tabuada dinâmica
Em vez de fixar o número no código (como `9`, `7` ou `8`), pedimos ao usuário qual tabuada ele quer calcular:

```portugol
programa
{
    funcao inicio()
    {
        inteiro contador, limite, resultado, tabuada
        contador = 0
        limite = 10

        escreva("Qual tabuada você quer que eu resolva? ")
        leia(tabuada)

        faca {
            resultado = tabuada * contador
            escreva(tabuada + " x " + contador + " = " + resultado + "\n")
            contador++
        } enquanto (contador <= limite)
    }
}
```

## Exercício extra proposto na aula
Perguntar também ao usuário qual deve ser o **limite** da tabuada (em vez de deixar fixo em `10`).
