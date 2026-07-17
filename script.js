const scrollElements = document.querySelectorAll('.scroll-reveal');
const options = {
  threshold: 0.12,
  rootMargin: '0px 0px -80px 0px'
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, options);

scrollElements.forEach(el => revealOnScroll.observe(el));

const heroLinks = document.querySelectorAll('a[href^="#"]');
heroLinks.forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const details = document.querySelectorAll('details');
details.forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      details.forEach(item => {
        if (item !== detail) item.open = false;
      });
    }
  });
});
