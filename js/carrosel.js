const slides = document.querySelectorAll('.carrosel__slide');
const intervalo = 4000;
let atual = 0;

function proximo () {
    slides[atual].classList.remove('ativo');
    atual = (atual + 1) % slides.length;
    slides[atual].classList.add('ativo');
}

const prefereSemAnimacao = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (slides.length > 1 && !prefereSemAnimacao) {
    setInterval(proximo, intervalo);
}