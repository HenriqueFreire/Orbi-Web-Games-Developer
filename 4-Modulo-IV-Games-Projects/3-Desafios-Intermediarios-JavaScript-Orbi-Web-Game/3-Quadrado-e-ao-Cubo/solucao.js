let limit = parseInt(gets());

for (let i = 1; i <= limit; i++) {
  let X = i * i;
  let Y = i * i * i;

  print(`${i} ${X} ${Y}`);
}
