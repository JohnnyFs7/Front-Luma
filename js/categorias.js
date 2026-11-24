const fileira = document.querySelector('.categorias__lista');
let velocidade = 0;
const zona = 80;
const velocidadeMaxima = 6;

fileira.addEventListener('mousemove', function (evento) {
  const caixa = fileira.getBoundingClientRect();
  const posicaoDoMouse = evento.clientX - caixa.left;

  if (posicaoDoMouse > caixa.width - zona) {
    velocidade =
      ((posicaoDoMouse - (caixa.width - zona)) / zona) * velocidadeMaxima;
  } else if (posicaoDoMouse < zona) {
    velocidade = -((zona - posicaoDoMouse) / zona) * velocidadeMaxima;
  } else {
    velocidade = 0;
  }
});

function rolar() {
  fileira.scrollLeft += velocidade;
  requestAnimationFrame(rolar);
}

requestAnimationFrame(rolar);
