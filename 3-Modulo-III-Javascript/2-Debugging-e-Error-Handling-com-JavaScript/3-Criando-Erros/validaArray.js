// Atividade prática: Debugging e Error Handling com JavaScript

function validaArray(arr, num) {
  try {
    if (!arr && !num) {
      throw new ReferenceError('Envie os parâmetros!');
    }
    if (typeof arr !== 'object' || arr === null) {
      throw new TypeError('O array precisa ser do tipo object!');
    }
    if (typeof num !== 'number') {
      throw new TypeError('Num precisa ser do tipo number!');
    }
    if (arr.length !== num) {
      throw new RangeError('Tamanho inválido!');
    }

    return arr;
  } catch (e) {
    if (e instanceof ReferenceError) {
      console.log('Este erro é um ReferenceError:', e.message);
    } else if (e instanceof TypeError) {
      console.log('Este erro é um TypeError:', e.message);
    } else if (e instanceof RangeError) {
      console.log('Este erro é um RangeError:', e.message);
    } else {
      console.log('Tipo de erro não esperado:', e);
    }
  } finally {
    console.log('--- Execução finalizada ---');
  }
}

validaArray();
validaArray(5, 5);
validaArray([], 'a');
validaArray([1, 2], 5);
console.log('Retorno válido:', validaArray([1, 2, 3, 4, 5], 5));
