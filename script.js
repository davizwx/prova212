let grupo1 = 0;
let grupo2 = 0;
let grupo3 = 0;
let grupo4 = 0;
const JOGADORES_POR_GRUPO = 10;

function distribua() {
    if (grupo1 + grupo2 + grupo3 + grupo4 >= JOGADORES_POR_GRUPO * 4) {
        document.getElementById("destaque").innerText = "Todos os 40 jogadores já foram distribuídos!";
        return;
    }

    let num = Math.floor(Math.random() * 100) + 1;
    let grupoSorteado = "";

    if (num <= 25 && grupo1 < JOGADORES_POR_GRUPO) {
        grupo1++;
        grupoSorteado = "Grupo 1";
    } else if (num <= 50 && grupo2 < JOGADORES_POR_GRUPO) {
        grupo2++;
        grupoSorteado = "Grupo 2";
    } else if (num <= 75 && grupo3 < JOGADORES_POR_GRUPO) {
        grupo3++;
        grupoSorteado = "Grupo 3";
    } else if (num <= 100 && grupo4 < JOGADORES_POR_GRUPO) {
        grupo4++;
        grupoSorteado = "Grupo 4";
    } else {
        distribua();
        return;
    }

    document.getElementById("destaque").innerText = `Jogador entrou no: ${grupoSorteado}!`;
    atualizarTela();
}

function atualizarTela() {
    document.getElementById("resultado").innerHTML = `
        Grupo 1: ${grupo1} / ${JOGADORES_POR_GRUPO} <br>
        Grupo 2: ${grupo2} / ${JOGADORES_POR_GRUPO} <br>
        Grupo 3: ${grupo3} / ${JOGADORES_POR_GRUPO} <br>
        Grupo 4: ${grupo4} / ${JOGADORES_POR_GRUPO}
    `;
}

function reiniciar() {
    grupo1 = 0;
    grupo2 = 0;
    grupo3 = 0;
    grupo4 = 0;
    document.getElementById("destaque").innerText = "Contagem zerada! Pronto para sortear.";
    atualizarTela();
}
