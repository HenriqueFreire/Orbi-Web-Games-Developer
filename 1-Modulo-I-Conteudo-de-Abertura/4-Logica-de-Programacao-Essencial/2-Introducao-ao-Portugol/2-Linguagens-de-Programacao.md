# O que são linguagens de programação?

- **Duração:** `20:40`
- **Instrutor:** Denilson Bonatti
- **Curso:** Lógica de Programação Essencial — Aula 2

## 1. O que é uma linguagem de programação?
Uma **escrita formal** que especifica um conjunto de instruções e regras usadas para gerar **programas (softwares)** — executáveis em computadores, smartphones (Android/iOS) ou qualquer dispositivo programável.

### Linguagens compiladas vs interpretadas
- **Compiladas:** o código-fonte é traduzido por um **compilador** para linguagem de máquina, gerando um arquivo executável antes de rodar (ex.: C#, C++, Delphi, Visual Basic).
- **Interpretadas:** o código-fonte é executado diretamente por outro programa/interpretador em tempo de execução (ex.: **JavaScript** no navegador, **PHP** no servidor).

## 2. Introdução ao Portugol Studio
No curso, usa-se o **Portugol Studio** para praticar pseudocódigo em português antes de migrar para linguagens profissionais.

### Estrutura básica
```portugol
programa
{
    funcao inicio()
    {
        cadeia aluno
        escreva("Digite o nome do aluno: ")
        leia(aluno)
        escreva("Seu nome é: " + aluno)
    }
}
```

- `programa { ... }` delimita o programa inteiro.
- `funcao inicio() { ... }` contém as instruções executadas automaticamente ao iniciar.
- `escreva(...)` exibe mensagens na tela; `leia(...)` captura dados digitados pelo usuário.
- No Portugol Studio, o operador de **concatenação** é `+` (não `&` como no Flowgorithm).

## Exercício proposto na aula
Criar um programa no Portugol Studio que peça as vendas de **janeiro, fevereiro, março e abril** de um funcionário, calcule e exiba:
- o **total de vendas**, e
- a **média** dos 4 meses.
