const n = parseInt(gets());
let melhorNota = -1;
let matricula = null;

for (let i = 0; i < n; i++) {
  const [mat, notaStr] = gets().trim().split(" ");
  const nota = parseFloat(notaStr);
  if (nota >= 8 && nota > melhorNota) {
    melhorNota = nota;
    matricula = mat;
  }
}

if (matricula !== null) {
  print(matricula);
} else {
  print("Minimum note not reached");
}
