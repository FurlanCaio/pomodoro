let tempo = document.getElementById("tempo");
let iniciar = document.getElementById("iniciar");
let pausar = document.getElementById("pausar");
let resetar = document.getElementById("resetar");

let tempo_padrao_segs = 25 * 60; // 25 minutos
let tempo_atual = tempo_padrao_segs;
let intervalo;

function mostrarTempo() {
    let minutos = Math.floor(tempo_atual / 60);
    let segundos = tempo_atual % 60;
    tempo.innerText = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}
mostrarTempo();

function atualizarTempo() {
    if (tempo_atual > 0) {
        tempo_atual--;
        mostrarTempo();
    } else {
        clearInterval(intervalo); // para o cronômetro quando chega a 0
    }
}

// Iniciar contagem
iniciar.addEventListener("click", () => {
    clearInterval(intervalo);
    intervalo = setInterval(atualizarTempo, 1000);
});

// Pausar contagem
pausar.addEventListener("click", () => {
    clearInterval(intervalo);
});

// Resetar contagem
resetar.addEventListener("click", () => {
    clearInterval(intervalo);
    tempo_atual = tempo_padrao_segs;
    mostrarTempo();
});
