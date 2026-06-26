// Brand roadmap tab switching
document.querySelectorAll('.brand-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const brand = tab.dataset.brand;
    document.querySelectorAll('.brand-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.brand-roadmap').forEach(r => r.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById('brand-' + brand);
    if (target) target.classList.add('active');
  });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.innerHTML = navLinks.classList.contains('open') ? '&#x2715;' : '&#9776;';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.innerHTML = '&#9776;';
  });
});

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

// Add fade-in to all major sections
document.querySelectorAll(
  '.why-card, .skill-category, .portfolio-card, .bmt-card, .process-step, .contact-card, .stat'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Stagger children within grids
document.querySelectorAll('.why-grid, .skills-categories, .portfolio-grid, .bmt-grid, .contact-options').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});

// Smooth active nav highlighting
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
