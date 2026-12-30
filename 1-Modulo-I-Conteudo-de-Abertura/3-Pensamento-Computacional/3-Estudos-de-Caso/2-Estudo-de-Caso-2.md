# Estudo de caso 2 — Soma de intervalo e busca binária

- **Duração:** `10:44`
- **Curso:** Pensamento Computacional — Aula 3

## 1. Soma de intervalo (de 1 a 200)
Em vez de somar número por número (`1 + 2 + 3 + ... + 200`), que é ineficiente e trabalhoso:

- **Decomposição e padrão:** somar os extremos indo em direção ao centro:
  - `1 + 200 = 201`
  - `2 + 199 = 201`
  - `3 + 198 = 201` ...
  - Esse resultado (`201`) se repete **100 vezes** (`200 / 2`) → `201 × 100 = 20.100`.
- **Generalização (abstração com variáveis `x` e `y`):**
  - `total = y / 2` *(quantidade de pares)*
  - `resultado_parcial = x + y` *(soma dos extremos)*
  - `resultado_final = total × resultado_parcial`
- **Algoritmo (linguagem natural):**
  1. Receber `x` e `y`.
  2. Calcular `total = y / 2`.
  3. Calcular `resultado_parcial = x + y`.
  4. Calcular `resultado_final = total × resultado_parcial`.
  5. Imprimir `resultado_final`.

*(Relacionado ao raciocínio lógico por **indução**: partir de um caso concreto para formular uma regra geral.)*

## 2. Adivinhe o número (reduzindo o espaço de busca)
Perguntar um número por vez (`é 1? é 2? é 3?`) desperdiça tentativas. Em vez disso, faça perguntas de **comparação** para cortar o intervalo:
- *"É maior que 50?"* → se **não**, descarta tudo acima de 50.
- *"É menor que 20?"* → continua restringindo o intervalo até encontrar o valor com muito menos tentativas.

## 3. Busca binária em vetor ordenado
A mesma lógica aplicada a estruturas de dados (ex.: vetor `[3, 5, 6, 9, 20, 17, 45]` — **precisa estar ordenado**):

1. **Ordenar** o vetor.
2. Encontrar o índice do **meio** (arredondando para inteiro se for ímpar).
3. Comparar o valor na posição do meio com o valor procurado.
4. Se não for igual, descartar a metade que não pode conter o valor e **repetir** os passos 2–3 na metade restante.
5. Se encontrar, retornar sucesso; se não restarem posições válidas, informar que o valor não existe no vetor.
