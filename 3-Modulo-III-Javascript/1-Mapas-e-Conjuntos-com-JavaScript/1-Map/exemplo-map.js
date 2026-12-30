// Exemplos de uso de Map vs Object em JavaScript

const myMap = new Map();

// Adicionando pares chave -> valor (chaves podem ser de qualquer tipo)
myMap.set('apple', 'fruit');
myMap.set(1, 'número um');
const chaveObj = { id: 10 };
myMap.set(chaveObj, 'objeto como chave');

console.log('get("apple"):', myMap.get('apple')); // fruit
console.log('get(1):', myMap.get(1));             // número um
console.log('get(chaveObj):', myMap.get(chaveObj));
console.log('has("apple"):', myMap.has('apple')); // true
console.log('size:', myMap.size);                 // 3

// Iterando diretamente com for...of
for (const [chave, valor] of myMap) {
  console.log('  ->', chave, '=>', valor);
}

// Removendo uma chave
myMap.delete('apple');
console.log('após delete("apple"):', myMap.get('apple')); // undefined
console.log('size final:', myMap.size);                   // 2

// Comparando com Object: chaves são sempre convertidas para string
const obj = { 1: 'um' };
console.log('Object.keys(obj):', Object.keys(obj)); // ['1']
console.log('Tamanho do Object:', Object.keys(obj).length);
