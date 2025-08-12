AOS.init({ duration: 1000, once: true });
// Select all nav links
const navLinks = document.querySelectorAll('a.nav-link');

// Smooth scroll + active class on click
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    if (this.hash !== '') {
      e.preventDefault();
      document.querySelector(this.hash).scrollIntoView({ 
        behavior: 'smooth'
      });

      // Remove active from all links & add to clicked
      navLinks.forEach(item => item.classList.remove('active'));
      this.classList.add('active');
    }
  });
});

// Navbar shadow effect on scroll + active section highlight
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.classList.add('shadow', 'bg-dark');
  } else {
    nav.classList.remove('shadow', 'bg-dark');
  }

  // Highlight link based on current section
  let fromTop = window.scrollY + 80; // offset for fixed navbar
  navLinks.forEach(link => {
    let section = document.querySelector(link.hash);
    if (
      section.offsetTop <= fromTop &&
      section.offsetTop + section.offsetHeight > fromTop
    ) {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    }
  });
});
