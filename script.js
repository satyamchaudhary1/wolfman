// ================= SLIDER =================
let track = document.querySelector('.slider-track');
let dots = document.querySelectorAll('.dot');
let current = 0;
let totalSlides = dots.length;
let interval = setInterval(nextSlide, 4000);

// Update slider position + dots
function updateSlider() {
  track.style.transform = `translateX(-${current * 100}vw)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === current);
  });
}

// Go to next slide
function nextSlide() {
  current = (current + 1) % totalSlides;
  updateSlider();
}

// Set specific slide (when clicking dots)
function setSlide(index) {
  current = index;
  updateSlider();
  resetInterval();
}

// Reset autoplay interval
function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 4000);
}

// Attach dot click handlers
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => setSlide(index));
});

// ================= NAV MENU =================
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');
const header = document.querySelector('header');
const logo = document.getElementById('logo');

// Toggle nav + hamburger ↔ X
menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('show');
  menuToggle.classList.toggle('open');

  // Pause slider when nav is open
  if (navbar.classList.contains('show')) {
    clearInterval(interval);
  } else {
    resetInterval();
  }
});

// Close nav when clicking a link
document.querySelectorAll('#navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('show');
    menuToggle.classList.remove('open');
    resetInterval();
  });
});

// ================= HEADER SHRINK =================
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('shrink');
  } else {
    header.classList.remove('shrink');
  }
});
