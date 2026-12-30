# Decomposição

- **Duração:** `11:22`
- **Curso:** Pensamento Computacional — Aula 2

## Resumo

> *"Se você não consegue resolver um problema, então existe um problema mais fácil que pode ser resolvido: encontre-o."* — George Pólya

A **decomposição** é o primeiro passo do Pensamento Computacional: dividir um problema grande e complexo em **subproblemas menores**, mais fáceis de resolver e gerenciar, para depois integrá-los na solução final.

### As duas fases: Análise e Síntese
1. **Análise:** estudar o problema e **quebrá-lo** em elementos menores e independentes para resolver com mais eficácia.
2. **Síntese:** **recombinar** as partes resolvidas de maneira **coerente**, recompondo o problema original.

### Ordem de execução das tarefas
- **Sequencial:** existe dependência entre as etapas (uma só começa após a outra terminar — executadas em fila).
- **Paralela:** tarefas independentes que podem rodar **ao mesmo tempo**, ganhando eficiência, tempo de execução e melhor uso de poder computacional.

### Como decompor na prática
1. Deixar o todo momentaneamente de lado e focar nos **subcomponentes**.
2. Identificar as **variáveis, características e dependências** de cada parte.
3. Resolver os subproblemas menores.
4. **Agregar** os resultados com coerência para entregar a solução original.

### Exemplos apresentados
- **Cozinhar:** identificar ingredientes e etapas, avaliar o que pode ser feito em paralelo vs sequência e combinar tudo com coerência.
- **Funcionamento de uma bicicleta:** separar peças (roda, correia, pedal) e entender como a interação entre elas gera o movimento.
- **Criar um app:** separar em definição de funcionalidades, interface e pré-requisitos técnicos.
- **Escrever um artigo:** primeiro estruturar tópicos principais e depois adicionar os textos de conexão para dar coerência.
- **Movimentos de um avatar (jogos):** em vez de escrever um bloco gigante de código, decompor as ações (ex.: *padrão* → *virar* → `direita()` / `esquerda()` e *mover* → `cima()` / `baixo()`). Assim, alterar um movimento exige mexer em apenas uma função.
