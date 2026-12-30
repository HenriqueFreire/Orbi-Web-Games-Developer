# Aplicação prática com matrizes e vetores

- **Duração:** `17:47`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 2

## 1. Vetores e Matrizes
- **Matriz:** coleção de variáveis do **mesmo tipo**, acessíveis por um único nome e organizadas em **linhas e colunas** (como uma tabela).
- **Vetor:** uma matriz de **uma única dimensão** (apenas uma linha/coluna de valores).
- **Índices:** identificam a posição de cada elemento e **sempre começam em `0`**.

## 2. Exemplo prático — Vetor com laço de repetição
```portugol
programa
{
    funcao inicio()
    {
        cadeia frutas[4]
        inteiro contador = 0

        frutas[0] = "Maçã"
        frutas[1] = "Pera"
        frutas[2] = "Uva"
        frutas[3] = "Jaca"

        faca {
            escreva(frutas[contador] + "\n")
            contador++
        } enquanto (contador <= 3)
    }
}
```

## 3. Exemplo prático — Matriz (tabela de produtos e quantidades)
Deixando os colchetes vazios (`[][]`), o Portugol deduz automaticamente as dimensões a partir dos valores atribuídos:

```portugol
programa
{
    funcao inicio()
    {
        cadeia cesta[][] = {
            {"Pera", "100"},
            {"Jaca", "200"},
            {"Maçã", "900"},
            {"Uva", "89"}
        }
        inteiro contador = 0

        faca {
            escreva("Produto: " + cesta[contador][0] + " | Quantidade: " + cesta[contador][1] + "\n")
            contador++
        } enquanto (contador <= 3)
    }
}
```

## Exercício proposto na aula
Criar uma matriz para armazenar **nome, cidade e telefone** de várias pessoas e usar um laço de repetição (`faca ... enquanto`) para exibir todos os registros.
