const words = [
  "Python Developer",
  "PHP & Laravel Developer",
  "Backend Developer",
];
let index = 0;
const span = document.getElementById("role");
setInterval(() => {
  index = (index + 1) % words.length;
  span.textContent = words[index];
}, 4000); // matches animation duration

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".navbar ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});


// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.querySelector(".navbar ul");
  const navLinks = document.querySelectorAll(".navbar ul li a");

  // 1. Toggle mobile menu when clicking the hamburger icon
  menuToggle.addEventListener("click", (e) => {
    navMenu.classList.toggle("show");
    
    // Stop click event from immediately bubbling up to the document
    e.stopPropagation();
  });

  // 2. Automatically close the menu when clicking any nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });

  // 3. Close the menu if clicking anywhere outside of it
  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
      navMenu.classList.remove("show");
    }
  });
});