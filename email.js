// =======================================
// Inicialização do EmailJS
// =======================================

emailjs.init("s_93P-AjSUsPQc1Ct");

// =======================================
// Função para enviar os e-mails
// =======================================

async function enviarEmail() {

    console.log("Entrou na função enviarEmail");

    const btn = document.querySelector("button[type='submit']");

    btn.disabled = true;
    btn.innerHTML = "Enviando... ❤️";

const amor = Number(document.getElementById("loveSlider").value);

let sentimento = "";

if (amor < 25) {
    sentimento = "💔 Nossa... acho que ainda preciso conquistar seu coração.";
} else if (amor < 50) {
    sentimento = "🥹 Ainda tenho uma chance? Prometo fazer você sorrir!";
} else if (amor == 50) {
    sentimento = "🤔 Estamos exatamente no meio... acho que um encontro resolve isso!";
} else if (amor < 75) {
    sentimento = "🥰 Isso já está ficando muito interessante!";
} else {
    sentimento = "💖 Eu sabia! Você está apaixonada!! ❤️";
}

const params = {

    nome: document.getElementById("nome").value.trim(),
    email: document.getElementById("email").value.trim(),

    porcentagem: amor + "% ❤️",

    sentimento: sentimento,

    data: document.getElementById("data").value,
    hora: document.getElementById("hora").value,
    local: document.getElementById("local").value.trim(),
    mensagem: document.getElementById("mensagem").value.trim()

};

console.log(params);

    try {

        // Email para você
        await emailjs.send(
            "service_3xm2oms",
            "template_r8w0q7q",
            params
        );

        // Email para ela
        await emailjs.send(
            "service_3xm2oms",
            "template_oxu1z0n",
            params
        );

        showPage(3);

    } catch (erro) {

        console.error("Erro:", erro);

        alert("Não foi possível enviar os e-mails.");

    } finally {

        btn.disabled = false;
        btn.innerHTML = "Confirmar Encontro ❤️";

    }

}