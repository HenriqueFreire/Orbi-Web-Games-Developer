const participantes = parseInt(gets());
let meninos = 0;
let meninas = 0;

for (let i = 0; i < participantes; i++) {
  const [, genero] = gets().trim().split(" ");
  if (genero === "M") {
    meninos++;
  } else if (genero === "F") {
    meninas++;
  }
}

print(`${meninos} carrinhos`);
print(`${meninas} bonecas`);
