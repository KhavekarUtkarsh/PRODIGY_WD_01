const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


const questions = document.querySelectorAll('.questions');

questions.forEach(question => {
  question.addEventListener('click', () => {
    const answer = question.parentElement.nextElementSibling;

    document.querySelectorAll('.answer').forEach(item => {
      if (item !== answer) {
        item.style.maxHeight = null;
      }
    });

    if (answer.style.maxHeight) {
      answer.style.maxHeight = null;
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});


const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeBtn = document.querySelector('.close-btn');

hamburger.addEventListener('click', () => {
  mobileMenu.style.display = 'block';
  setTimeout(() => mobileMenu.classList.add('open'), 10);
  closeBtn.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  setTimeout(() => mobileMenu.style.display = 'none', 300);
  closeBtn.style.display = 'none';
});

const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    setTimeout(() => mobileMenu.style.display = 'none', 300);
    closeBtn.style.display = 'none';
  });
});
