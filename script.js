// Small reveal effect; content remains readable if JavaScript is disabled.
const revealTargets = document.querySelectorAll('.project, .about-grid, .skills-grid, .contact');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
revealTargets.forEach((el) => observer.observe(el));
