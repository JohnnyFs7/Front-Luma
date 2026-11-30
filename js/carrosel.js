const faixa = document.getElementById("carrossel-faixa");

const tempoPorSlide = 5000;
const semAnimacao = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
let cronometro = null;

function avancar() {
  const largura = faixa.clientWidth;
  const total = faixa.children.length;
  const atual = Math.round(faixa.scrollLeft / largura);
  const novo = (atual + 1) % total;

  faixa.scrollTo({
    left: novo * largura,
    behavior: semAnimacao ? "auto" : "smooth",
  });
}

function iniciar() {
  parar();
  cronometro = setInterval(avancar, tempoPorSlide);
}

function parar() {
  clearInterval(cronometro);
}

if (!semAnimacao) {
  faixa.parentElement.classList.add("carrossel--animado");
}

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      entrada.target.classList.toggle(
        "carrossel__deslizar--ativo",
        entrada.isIntersecting,
      );
    });
  },
  { root: faixa, threshold: 0.6 },
);

Array.from(faixa.children).forEach((slide) => observador.observe(slide));

faixa.addEventListener("mouseenter", parar);
faixa.addEventListener("mouseleave", iniciar);

iniciar();
