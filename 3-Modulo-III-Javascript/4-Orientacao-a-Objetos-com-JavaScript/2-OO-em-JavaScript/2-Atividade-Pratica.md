# Atividade prática — Conta Bancária

- **Duração:** `14:36`
- **Instrutora:** Stephany Nusch
- **Curso:** Orientação a Objetos com JavaScript — Aula 2

## Requisitos implementados
1. Classe **`ContaBancaria`** com `agencia`, `numero`, `tipo`, `_saldo` (getter/setter `saldo`), `sacar(valor)` e `depositar(valor)`.
2. Classe **`ContaCorrente`** herdando de `ContaBancaria`, com `tipo = 'corrente'` e getter/setter **`cartaoCredito`**.
3. Classe **`ContaPoupanca`** herdando de `ContaBancaria`, com `tipo = 'poupança'`.
4. Classe **`ContaUniversitaria`** herdando de `ContaBancaria`, com `tipo = 'universitária'` e `sacar(valor)` limitado a valores **menores que `500`** (polimorfismo!).

Veja o código executável em [contaBancaria.js](./contaBancaria.js).
