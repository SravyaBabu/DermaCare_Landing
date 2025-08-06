document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("nav a").forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", function (e) {
      const emailField = form.querySelector("input[type='email']");
      const email = emailField.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        emailField.focus();
        e.preventDefault();
      }
    });
    const toggleButton = document.createElement("button");
    toggleButton.textContent = "Toggle Dark Mode";
    toggleButton.style.position = "fixed";
    toggleButton.style.bottom = "20px";
    toggleButton.style.right = "20px";
    toggleButton.style.padding = "0.5rem 1rem";
    toggleButton.style.backgroundColor = "#0077cc";
    toggleButton.style.color = "#fff";
    toggleButton.style.border = "none";
    toggleButton.style.borderRadius = "5px";
    toggleButton.style.cursor = "pointer";
    document.body.appendChild(toggleButton);
    toggleButton.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
    });
  });
  