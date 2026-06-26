// ================================
// Elementos
// ================================

const pages = document.querySelectorAll(".page");
const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const music = document.getElementById("music");
const form = document.getElementById("form");

// ================================
// Troca de telas
// ================================

function showPage(index){

    pages.forEach(page => page.classList.remove("active"));

    pages[index].classList.add("active");

}

// ================================
// Botão Descobrir
// ================================

startBtn.addEventListener("click", () => {

    if(music){
        music.play().catch(() => {});
    }

    showPage(1);

});

// ================================
// Botão SIM
// ================================

yesBtn.addEventListener("click", () => {

    showPage(2);

});

// ================================
// Formulário
// ================================

form.addEventListener("submit", function(e){

    e.preventDefault();

    enviarEmail();

});

// ================================
// Barra de porcentagem do amor ❤️
// ================================

const slider = document.getElementById("loveSlider");
const loveValue = document.getElementById("loveValue");

// Cria a mensagem abaixo da porcentagem
const mensagem = document.createElement("p");
mensagem.id = "loveMessage";
mensagem.style.marginTop = "15px";
mensagem.style.fontSize = "18px";
mensagem.style.fontWeight = "bold";
mensagem.style.transition = "0.3s";

loveValue.insertAdjacentElement("afterend", mensagem);

function atualizarBarra() {

    const valor = Number(slider.value);

    loveValue.innerHTML = valor + "% ❤️";

    if (valor < 25) {

        mensagem.innerHTML = "💔 Nossa... acho que ainda preciso conquistar seu coração.";
        mensagem.style.color = "#d32f2f";

    } else if (valor < 50) {

        mensagem.innerHTML = "🥹 Ainda tenho uma chance? Prometo fazer você sorrir!";
        mensagem.style.color = "#ff9800";

    } else if (valor == 50) {

        mensagem.innerHTML = "🤔 Estamos exatamente no meio... acho que um encontro resolve isso!";
        mensagem.style.color = "#fb8c00";

    } else if (valor < 75) {

        mensagem.innerHTML = "🥰 Isso já está ficando muito interessante!";
        mensagem.style.color = "#4caf50";

        fogos();

    } else {

        mensagem.innerHTML = "💖 Eu sabia! Você está apaixonada!! ❤️";
        mensagem.style.color = "#e91e63";

        fogos();
    }

}

slider.addEventListener("input", atualizarBarra);

atualizarBarra();


// ================================
// Fogos de Amor ❤️
// ================================

function fogos() {

    for (let i = 0; i < 80; i++) {

        const emoji = document.createElement("div");

        emoji.innerHTML = ["❤️","💖","💕","💘","✨","🎉","🎊"][Math.floor(Math.random() * 7)];

        emoji.style.position = "fixed";
        emoji.style.left = "50%";
        emoji.style.top = "50%";
        emoji.style.fontSize = (Math.random() * 20 + 20) + "px";
        emoji.style.pointerEvents = "none";
        emoji.style.zIndex = "9999";

        document.body.appendChild(emoji);

        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 400 + 100;

        const x = Math.cos(angulo) * distancia;
        const y = Math.sin(angulo) * distancia;

        emoji.animate(
            [
                {
                    transform: "translate(0,0) scale(1)",
                    opacity: 1
                },
                {
                    transform: `translate(${x}px, ${y}px) scale(0)`,
                    opacity: 0
                }
            ],
            {
                duration: 1800,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            emoji.remove();
        }, 1800);

    }

}

// ================================
// Botão NÃO foge
// ================================

function moverBotao(){

    const largura = window.innerWidth - noBtn.offsetWidth - 30;

    const altura = window.innerHeight - noBtn.offsetHeight - 30;

    const x = Math.random() * largura;

    const y = Math.random() * altura;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}

noBtn.addEventListener("mouseover", moverBotao);