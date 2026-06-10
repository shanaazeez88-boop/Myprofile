// Toggle mobile navigation menu on small screens.
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navLinkItems = document.querySelectorAll(".nav-link");
const revealElements = document.querySelectorAll(".reveal");
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

navToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Smooth scrolling active nav link handling.
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + window.innerHeight * 0.2;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinkItems.forEach((item) => item.classList.remove("active"));
      navLink?.classList.add("active");
    }
  });

  revealElements.forEach((element) => {
    const revealTop = element.getBoundingClientRect().top;
    if (revealTop < window.innerHeight - 80) {
      element.classList.add("active");
    }
  });
});

// Initialize reveal animations on first load.
window.addEventListener("load", () => {
  window.dispatchEvent(new Event("scroll"));
});

// Simple placeholder form handler with validation feedback.
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "Please fill in all fields before sending.";
    return;
  }

  formMessage.textContent = "Thank you! Your message is ready to send. Replace this handler with your own backend later.";
  form.reset();
});
