document.getElementById('year').textContent = new Date().getFullYear();

const arrow = document.querySelector('.container-arrow-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    arrow.classList.add('show');
  } else {
    arrow.classList.remove('show');
  }
});

arrow.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

document.getElementById('leadForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  const numeroDestino = '5521951019233';

  const texto = encodeURIComponent(
`Olá! Meu nome é ${nome}
WhatsApp: ${telefone}
Interesse: ${mensagem}`
  );

  window.open(
    `https://wa.me/${numeroDestino}?text=${texto}`,
    '_blank'
  );

  this.reset();
});