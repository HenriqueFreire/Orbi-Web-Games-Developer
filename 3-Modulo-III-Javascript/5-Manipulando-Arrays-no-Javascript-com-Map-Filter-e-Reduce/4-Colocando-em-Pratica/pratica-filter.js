// Prática 2: filter — retornar apenas números pares

function filtraPares(arr) {
  return arr.filter((item) => item % 2 === 0);
}

const meuArray = [1, 23, 55, 67, 30, 2, 4];
console.log('Pares:', filtraPares(meuArray));
console.log('Original intacto:', meuArray);
