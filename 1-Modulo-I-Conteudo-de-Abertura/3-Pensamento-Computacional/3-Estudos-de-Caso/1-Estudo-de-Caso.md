# Estudo de caso — Sobrevivência na floresta

- **Duração:** `11:34`
- **Curso:** Pensamento Computacional — Aula 3

## Cenário
Uma pessoa se perdeu na floresta e precisa **sobreviver** até encontrar resgate. Como aplicar os pilares do Pensamento Computacional para resolver o problema de forma estruturada?

### 1. Decomposição
O problema maior (*sobreviver*) é dividido em **3 subproblemas principais**:
- **Água:** captar água da chuva ou encontrar uma nascente/fonte potável (e ferver para eliminar microrganismos).
- **Comida:** coletar frutas/plantas conhecidas, caçar (com armadilhas e ferramentas) ou pescar — e preparar/assar o alimento.
- **Abrigo:** garantir local quente e seco, proteção contra perigos e boa localização.

### 2. Reconhecimento de padrões
Analisando os 3 subproblemas, um elemento **se repete em todos eles** — é o recurso primordial:
- **Fogo:** necessário para **ferver água**, **assar/cozinhar comida** e **aquecer o abrigo**.

### 3. Abstração
Criação de um **mapa** simplificado do terreno, ignorando detalhes irrelevantes (como tipo de vegetação ou montanhas distantes) e mantendo apenas os **pontos essenciais**:
- Ponto de observação (para vigiar resgate e terreno);
- Fontes de água e áreas de frutas/caça;
- Zonas de perigo (ex.: presença de predadores);
- Local ideal para construir o abrigo.

### 4. Algoritmo (exemplo: cozinhar um peixe)
Sequência de passos incluindo **execução paralela** (tarefas independentes):
1. Pescar o peixe.
2. Em paralelo:
   - Colocar água na panela → ferver → fazer o cozido (ex.: usando a cabeça do peixe para aproveitar nutrientes).
   - Limpar o peixe → assar o filé.

> **Lembrete:** não é obrigatório usar todos os 4 pilares em todo problema — aplique apenas os que forem necessários ao contexto.
