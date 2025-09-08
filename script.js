// ===== Smooth Scroll for Navigation =====

document.querySelectorAll('nav a').forEach(link => {

  link.addEventListener('click', function (e) {

    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);

    const targetElement = document.getElementById(targetId);

    window.scrollTo({

      top: targetElement.offsetTop - 60,

      behavior: 'smooth'

    });

  });

});

// ===== Contact Form Validation =====

const form = document.querySelector('form');

form.addEventListener('submit', function (e) {

  e.preventDefault(); // Prevent form from actually submitting

  const name = form.querySelector('input[name="name"]').value.trim();

  const email = form.querySelector('input[name="email"]').value.trim();

  const message = form.querySelector('textarea[name="message"]').value.trim();

  // Simple validation

  if (!name || !email || !message) {

    alert("⚠ Please fill in all fields before submitting.");

    return;

  }

  // Email format check

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!emailPattern.test(email)) {

    alert("⚠ Please enter a valid email address.");

    return;

  }

  // Success Message

  alert(`✅ Thank you, ${name}! Your message has been sent successfully.`);

  // Reset form after submission

  form.reset();

});

// ===== Highlight Active Section in Navbar =====

window.addEventListener('scroll', () => {

  const sections = document.querySelectorAll("section");

  const navLinks = document.querySelectorAll("nav a");

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 70;

    if (scrollY >= sectionTop) {

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {

      link.classList.add("active");

    }

  });

});