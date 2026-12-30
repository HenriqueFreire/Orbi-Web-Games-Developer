// Atividade prática: Orientação a Objetos com JavaScript — Conta Bancária

class ContaBancaria {
  constructor(agencia, numero, tipo) {
    this.agencia = agencia;
    this.numero = numero;
    this.tipo = tipo;
    this._saldo = 0;
  }

  get saldo() {
    return this._saldo;
  }

  set saldo(valor) {
    this._saldo = valor;
  }

  sacar(valor) {
    if (valor > this._saldo) {
      return 'Operação negada: saldo insuficiente.';
    }
    this._saldo -= valor;
    return this._saldo;
  }

  depositar(valor) {
    this._saldo += valor;
    return this._saldo;
  }
}

class ContaCorrente extends ContaBancaria {
  constructor(agencia, numero, cartaoCredito) {
    super(agencia, numero, 'corrente');
    this._cartaoCredito = cartaoCredito;
  }

  get cartaoCredito() {
    return this._cartaoCredito;
  }

  set cartaoCredito(valor) {
    this._cartaoCredito = valor;
  }
}

class ContaPoupanca extends ContaBancaria {
  constructor(agencia, numero) {
    super(agencia, numero, 'poupança');
  }
}

class ContaUniversitaria extends ContaBancaria {
  constructor(agencia, numero) {
    super(agencia, numero, 'universitária');
  }

  sacar(valor) {
    if (valor >= 500) {
      return 'Operação negada: limite de saque R$ 499,99 para conta universitária.';
    }
    return super.sacar(valor);
  }
}

// Testes rápidos
const cc = new ContaCorrente(1, 234, true);
console.log('CC depósito 1000:', cc.depositar(1000));
console.log('CC saque 250:', cc.sacar(250));
console.log('CC cartão:', cc.cartaoCredito);

const cu = new ContaUniversitaria(1, 567);
cu.depositar(1000);
console.log('CU saque 500:', cu.sacar(500));
console.log('CU saque 200:', cu.sacar(200));
