let jogador = null;
let vencedor = null;

const jogadorSelecionado = document.getElementById('jogador-selecionado');
const vencedorSelecionado = document.getElementById('vencedor-selecionado');

mudarJogador('X');

function escolherQuadrado(id) {
    if (vencedor !== null) {
        return;
    }

    const quadrado = document.getElementById(id);
    if (quadrado.textContent !== '') {
        return;
    }

    quadrado.textContent = jogador;
    quadrado.setAttribute('aria-label', `Quadrado ${id}: ${jogador}`);

    if (jogador === 'X') {
        jogador = 'O';
    } else {
        jogador = 'X';
    }

    mudarJogador(jogador);
}

function mudarJogador(valor) {
    jogador = valor;
    jogadorSelecionado.textContent = jogador;
}
