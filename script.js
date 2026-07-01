// NAV scroll state
const navbar = document.getElementById('navbar');
if (navbar) {
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();
}

// Mobile hamburger menu
const navToggle = document.getElementById('navToggle');
if (navToggle && navbar) {
  const closeMenu = () => {
    navbar.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.classList.toggle('menu-open', isOpen);
  });
  navbar.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
  // close if resized up to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

// Reveal-on-scroll animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Hero slideshow
const slides = document.querySelectorAll('.slides .slide');
const dots = document.querySelectorAll('.slide-dots .dot');
const slideDuration = 7000;
let slideIndex = 0;
let slideTimer;

const setSlide = (nextIndex) => {
  if (!slides.length) return;
  slides[slideIndex].classList.remove('is-active');

  slideIndex = nextIndex;
  slides[slideIndex].classList.add('is-active');

  dots.forEach((dot, index) => {
    const fill = dot.querySelector('.dot-fill');
    if (fill) {
      fill.style.animation = 'none';
      fill.style.width = '0';
    }

    dot.classList.toggle('is-active', index === slideIndex);
    dot.classList.toggle('is-complete', index < slideIndex);

    if (fill && index < slideIndex) {
      fill.style.width = '100%';
    }

    if (fill && index === slideIndex) {
      void fill.offsetHeight;
      fill.style.animation = `dotFill ${slideDuration}ms linear`;
    }
  });
};

const startSlideTimer = () => {
  slideTimer = window.setInterval(() => {
    setSlide((slideIndex + 1) % slides.length);
  }, slideDuration);
};

const restartSlideTimer = () => {
  if (slideTimer) window.clearInterval(slideTimer);
  startSlideTimer();
};

if (slides.length) {
  setSlide(0);
  startSlideTimer();
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      setSlide(index);
      restartSlideTimer();
    });
  });
}

// Booking form -> WhatsApp
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(bookingForm);
    const lines = [
      'Hello Nail Craft! I would like to book an appointment.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Service: ${data.get('service')}`,
      `Preferred Date: ${data.get('date')}`,
      `Preferred Time: ${data.get('time')}`
    ];
    const notes = data.get('notes');
    if (notes) lines.push(`Notes: ${notes}`);

    const message = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/917760829317?text=${message}`, '_blank');
  });
}
