    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
   // Animate CTA button on load
   window.addEventListener('DOMContentLoaded', () => {
     const btn = document.querySelector('.cta-btn');
     btn.classList.add('animate');
   });