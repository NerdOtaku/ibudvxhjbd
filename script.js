// ===== Controle de acessibilidade =====
const aumentarFonte = document.getElementById("aumentar-fonte");
const diminuirFonte = document.getElementById("diminuir-fonte");
const corpo = document.body;

aumentarFonte.addEventListener("click", () => {
    let tamanhoAtual = parseFloat(window.getComputedStyle(corpo).fontSize);
    corpo.style.fontSize = (tamanhoAtual + 2) + "px";
});

diminuirFonte.addEventListener("click", () => {
    let tamanhoAtual = parseFloat(window.getComputedStyle(corpo).fontSize);
    corpo.style.fontSize = (tamanhoAtual - 2) + "px";
});

// Alternar contraste
document.getElementById("alterna-contraste").addEventListener("click", () => {
    document.body.classList.toggle("contraste-alto");
});

// ===== ScrollReveal =====
ScrollReveal().reveal('.inicio-fundo', { delay: 500, distance: '50px', origin: 'bottom' });
ScrollReveal().reveal('.secao-Illit', { delay: 500, distance: '50px', origin: 'left' });
ScrollReveal().reveal('#galeria', { delay: 500, distance: '50px', origin: 'right' });