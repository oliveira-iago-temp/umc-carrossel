// Inicializa o carrossel com troca automática a cada 5 segundos
var el = document.getElementById('carouselPrincipal');

if (el) {
  new bootstrap.Carousel(el, { interval: 5000 });
}
