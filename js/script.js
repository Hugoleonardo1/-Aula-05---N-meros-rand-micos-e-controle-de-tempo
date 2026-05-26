let tempoRestante = 10;
let pontos = 0;
let intervalo;
const frutas = ["🍎", "🍉", "🍌", "🍇", "🍍", "🥝", "🥭", "🍓"];

document.getElementById("tempo").textContent = tempoRestante;

function criarFruta() {
    let fruta = document.createElement("div");
    fruta.classList.add("fruta");
    fruta.textContent = frutas[Math.floor(Math.random() * frutas.length)];

    let larguraMax = window.innerWidth - 50;
    let alturaMax = window.innerHeight - 50;

    fruta.style.left = Math.random() * larguraMax + "px";
    fruta.style.top = Math.random() * alturaMax + "px";

    fruta.addEventListener("click", () => {
        fruta.remove();
        pontos++;
        document.getElementById("pontos").textContent = pontos;
    });

    document.getElementById("game-area").appendChild(fruta);

    setTimeout(() => {
        if (fruta.parentNode) fruta.remove();
    }, 2000); // Agora a fruta desaparece após 2 segundos
}

function iniciarJogo() {
    intervalo = setInterval(() => {
        tempoRestante--;
        document.getElementById("tempo").textContent = tempoRestante;
        criarFruta();

        if (tempoRestante <= 0) finalizarJogo();
    }, 1000); // Agora as frutas aparecem a cada 1 segundo
}

function finalizarJogo() {
    clearInterval(intervalo);
    alert(`Fim de Jogo! Você cortou ${pontos} frutas! 🥳`);
    location.reload();
}

iniciarJogo();// Arquivo de script vazio 