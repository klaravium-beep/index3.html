const overlays = document.querySelectorAll('.overlay');
const slides = document.querySelectorAll('.slides img');
const nameEl = document.getElementById('productName');
const priceEl = document.getElementById('productPrice');

slides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    // Hide all overlays
    overlays.forEach(o => o.style.display = 'none');
    // Show clicked overlay
    document.getElementById('overlay' + (i+1)).style.display = 'block';
    // Update product info
    nameEl.textContent = slide.dataset.name;
    priceEl.textContent = 'Price: ' + slide.dataset.price;
  });
});
