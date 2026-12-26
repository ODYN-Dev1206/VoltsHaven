import './js/header';
import photos from './js/hero-img';

const heroImg = document.getElementById('heroImg');

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const slides = shuffle(photos);
let current = 0;

function showPhoto() {
  const { src, alt } = slides[current];
  heroImg.src = src;
  heroImg.alt = alt;
}

showPhoto();

setInterval(() => {
  current = (current + 1) % slides.length;
  showPhoto();
}, 5000);