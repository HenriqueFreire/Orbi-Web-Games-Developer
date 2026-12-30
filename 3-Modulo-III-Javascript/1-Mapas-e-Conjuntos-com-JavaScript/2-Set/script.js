// Atividade 1: Retornar nomes de usuários com papel "Admin" usando Map
function getAdmins(map) {
  const admins = [];
  for (const [key, value] of map) {
    if (value === 'Admin') {
      admins.push(key);
    }
  }
  return admins;
}

const usuarios = new Map();
usuarios.set('Luiz', 'Admin');
usuarios.set('Stephany', 'Admin');
usuarios.set('Jorge', 'User');
usuarios.set('Natália', 'Admin');

console.log('Admins:', getAdmins(usuarios));

// Atividade 2: Retornar um novo array apenas com valores únicos usando Set + spread
const meuArray = [30, 30, 40, 5, 223, 2049, 3034, 5];

function valoresUnicos(arr) {
  const mySet = new Set(arr);
  return [...mySet];
}

console.log('Valores únicos:', valoresUnicos(meuArray));
