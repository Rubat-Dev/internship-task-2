AOS.init({ duration: 1000, once: true });
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('shadow', scrollY > 50);
  navbar.classList.toggle('bg-dark', scrollY > 50);
  const fromTop = scrollY + 80;
  navLinks.forEach(link => {
    const sec = document.querySelector(link.hash);
    if (sec && sec.offsetTop <= fromTop && sec.offsetTop + sec.offsetHeight > fromTop) {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    }
  });
});