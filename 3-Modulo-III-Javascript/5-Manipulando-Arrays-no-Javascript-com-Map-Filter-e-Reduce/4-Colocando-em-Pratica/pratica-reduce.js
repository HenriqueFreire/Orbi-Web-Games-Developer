// Prática 3: reduce — soma simples e saldo final após lista de compras

function somaNumeros(arr) {
  return arr.reduce((prev, current) => prev + current);
}

console.log('Soma [1, 2, 3, 4]:', somaNumeros([1, 2, 3, 4]));

const lista = [
  { name: 'sabão em pó', preco: 30 },
  { name: 'cereal', preco: 12 },
  { name: 'toalha', preco: 30 },
];

function calculaSaldo(saldoDisponivel, lista) {
  return lista.reduce((prev, current) => prev - current.preco, saldoDisponivel);
}

console.log('Saldo final (inicial 100):', calculaSaldo(100, lista));
