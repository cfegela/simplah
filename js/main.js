(function () {
  "use strict";

  // Mobile hamburger navigation
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");

  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    siteNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    // Close menu when clicking a nav link
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest(".nav-link")) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) {
        setMenuOpen(false);
      }
    });

    // Reset mobile menu state on desktop resize
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    });
  }

  // Interactive contact form handling
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = contactForm.elements["name"].value.trim();
      var email = contactForm.elements["email"].value.trim();
      var message = contactForm.elements["message"].value.trim();

      formStatus.className = "form-status";
      formStatus.textContent = "";

      if (!name || !email || !message) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please fill in your name, email address, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      formStatus.classList.add("success");
      formStatus.textContent =
        "Thanks, " +
        name +
        "! Your message has been prepared. (Connect a form backend or email endpoint to deliver submissions.)";
      contactForm.reset();
    });
  }
})();
