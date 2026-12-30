// Exemplo prático de Promise e async/await (funciona offline em Node.js)

async function resolvePromise(sucesso = true) {
  const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (sucesso) {
        resolve('Resolvida com sucesso!');
      } else {
        reject(new Error('Falha simulada na Promise'));
      }
    }, 200);
  });

  try {
    const result = await myPromise;
    console.log('Resultado:', result);
  } catch (err) {
    console.log('Erro capturado:', err.message);
  }
}

(async () => {
  await resolvePromise(true);
  await resolvePromise(false);
})();
