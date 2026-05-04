/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 1800);
});

/* ===== PARTICLES BACKGROUND ===== */
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const count = Math.min(80, Math.floor(window.innerWidth / 18));

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = ['#39ff14', '#00d4ff', '#ff2d55', '#ffd700'][Math.floor(Math.random() * 4)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < count; i++) particles.push(new Particle());

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = '#39ff14';
          ctx.globalAlpha = 0.05 * (1 - dist / 120);
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}
initParticles();

/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 50);
  if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 500);
});

/* ===== MOBILE MENU ===== */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

/* ===== RIPPLE EFFECT ON BUTTONS ===== */
document.querySelectorAll('.btn, .add-cart-btn, .overlay-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ===== PRODUCT SLIDER ===== */
function initSliders() {
  document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.slider-track');
    const prevBtn = wrapper.querySelector('.slider-btn.prev');
    const nextBtn = wrapper.querySelector('.slider-btn.next');
    if (!track || !prevBtn || !nextBtn) return;

    const cardWidth = 340; // card min-width + margin
    let position = 0;

    function getMaxScroll() {
      return Math.max(0, track.scrollWidth - wrapper.offsetWidth);
    }

    nextBtn.addEventListener('click', () => {
      position = Math.min(position + cardWidth, getMaxScroll());
      track.style.transform = `translateX(-${position}px)`;
    });

    prevBtn.addEventListener('click', () => {
      position = Math.max(position - cardWidth, 0);
      track.style.transform = `translateX(-${position}px)`;
    });

    // Touch/swipe support
    let startX, isDragging = false;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; isDragging = true; });
    track.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const diff = startX - e.touches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) { nextBtn.click(); } else { prevBtn.click(); }
        isDragging = false;
      }
    });
    track.addEventListener('touchend', () => { isDragging = false; });
  });
}
initSliders();

/* ===== SCROLL REVEAL ANIMATIONS ===== */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const trigger = window.innerHeight * 0.85;
    if (top < trigger) el.classList.add('active');
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ===== ADD TO CART ANIMATION ===== */
let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');
const notification = document.getElementById('cartNotification');

document.querySelectorAll('.add-cart-btn, .overlay-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;

    // Button animation
    if (this.classList.contains('add-cart-btn')) {
      this.textContent = '✓ Added!';
      this.classList.add('added');
      setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.classList.remove('added');
      }, 1500);
    }

    // Show notification
    if (notification) {
      notification.textContent = '🛒 Item added to cart!';
      notification.classList.add('show');
      setTimeout(() => notification.classList.remove('show'), 2000);
    }
  });
});

/* ===== SCROLL TO TOP ===== */
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===== COUNTER ANIMATION (ABOUT SECTION) ===== */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(counter => {
    if (counter.dataset.animated) return;
    const rect = counter.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    counter.dataset.animated = 'true';
    const target = parseInt(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { current = target; clearInterval(timer); }
      counter.textContent = Math.floor(current) + suffix;
    }, 25);
  });
}
window.addEventListener('scroll', animateCounters);

/* ===== TILT EFFECT ON PRODUCT CARDS ===== */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ===== SMOOTH SCROLL FOR NAV LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== CHATBOT WIDGET ===== */
const chatToggle = document.getElementById('chatbotToggle');
const chatPopup = document.getElementById('chatbotPopup');
const chatClose = document.getElementById('chatbotClose');
const chatIcon = document.getElementById('chatIcon');
const chatCloseIcon = document.getElementById('chatCloseIcon');
const chatPulse = document.querySelector('.chat-pulse');

function toggleChat() {
  const isOpen = chatPopup.classList.toggle('active');
  chatIcon.style.display = isOpen ? 'none' : 'block';
  chatCloseIcon.style.display = isOpen ? 'block' : 'none';
  if (chatPulse) chatPulse.style.display = isOpen ? 'none' : 'block';
}

if (chatToggle) chatToggle.addEventListener('click', toggleChat);
if (chatClose) chatClose.addEventListener('click', toggleChat);
