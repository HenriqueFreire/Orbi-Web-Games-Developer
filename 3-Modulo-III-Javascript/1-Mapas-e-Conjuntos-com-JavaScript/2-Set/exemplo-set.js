// Exemplos de uso de Set vs Array em JavaScript

const mySet = new Set();

// Adicionando valores (duplicatas são ignoradas automaticamente)
mySet.add(1);
mySet.add(5);
mySet.add(5);
mySet.add('texto');

console.log('Set:', mySet);           // Set(3) { 1, 5, 'texto' }
console.log('size:', mySet.size);     // 3
console.log('has(5):', mySet.has(5)); // true

// Removendo um valor
mySet.delete(5);
console.log('após delete(5):', mySet.has(5)); // false

// Iterando com for...of
for (const item of mySet) {
  console.log('  ->', item);
}

// Removendo duplicatas de um Array usando Set + spread
const duplicados = [1, 2, 2, 3, 4, 4, 4, 5];
const semDuplicatas = [...new Set(duplicados)];
console.log('Original:', duplicados);
console.log('Únicos:', semDuplicatas);
