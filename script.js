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



// Typing effect in hero
const roles = ["Frontend Developer", "React Developer", "UI Enthusiast","Frame-Works Expert like","Tailwind Bootstrap Chakra UI","Git and Github Expert","Responsive Design Expert"];
let i = 0, j = 0, current = "", isDeleting = false;
const typing = document.querySelector(".lead");

function typeEffect() {
  if (i < roles.length) {
    if (!isDeleting && j <= roles[i].length) {
      current = roles[i].substring(0, j++);
    } else if (isDeleting && j > 0) {
      current = roles[i].substring(0, j--);
    }
    typing.textContent = current;

    if (j === roles[i].length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    } else if (j === 0 && isDeleting) {
      isDeleting = false;
      i = (i + 1) % roles.length;
    }
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}
typeEffect();
