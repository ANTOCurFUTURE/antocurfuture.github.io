// ANTOC UR Future script
// Carra Hines, Capstone Milestone 3
// Adds the contact form thank-you message and the mobile menu toggle button.

console.log("ANTOC UR Future script loaded.");

// Part B: Contact form thank-you message
const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector("#form-message");
const fullName = document.querySelector("#full-name");
const pillar = document.querySelector("#pillar");

function showMessage(event) {
  event.preventDefault();
  const chosenPillar = pillar.options[pillar.selectedIndex].text;
  formMessage.textContent = `Thanks, ${fullName.value}! We appreciate your interest in ${chosenPillar}. This is a class project, so your message was not sent.`;
  contactForm.reset();
}

if (contactForm) {
  contactForm.addEventListener("submit", showMessage);
}

// Part C (Option 1): Menu button for phones
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#main-menu");

function toggleMenu() {
  menu.classList.toggle("is-open");
  const isOpen = menu.classList.contains("is-open");
  menuButton.setAttribute("aria-expanded", isOpen);
}

if (menuButton && menu) {
  menuButton.addEventListener("click", toggleMenu);
}
