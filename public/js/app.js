console.log('Brew Bliss Coffee Shop Loaded Successfully');

const cards = document.querySelectorAll('.coffee-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.03)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
  });
});