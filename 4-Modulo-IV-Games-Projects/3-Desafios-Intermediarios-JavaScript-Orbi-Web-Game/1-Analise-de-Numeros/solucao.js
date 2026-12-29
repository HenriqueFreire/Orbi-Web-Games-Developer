let valoresPares = 0;
let valoresImpares = 0;
let valoresPositivos = 0;
let valoresNegativos = 0;

for (let i = 0; i < 5; i++) {
  const valor = parseInt(gets());

  if (valor % 2 === 0) {
    valoresPares++;
  } else {
    valoresImpares++;
  }

  if (valor > 0) {
    valoresPositivos++;
  } else if (valor < 0) {
    valoresNegativos++;
  }
}

print(`${valoresPares} par(es)`);
print(`${valoresImpares} impar(es)`);
print(`${valoresPositivos} positivo(s)`);
print(`${valoresNegativos} negativo(s)`);
