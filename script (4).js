/* ==========================================================================
   Projet 1 : CV / Portfolio — Interactions JavaScript
   - Mode sombre / clair persistant
   - Bouton "Retour en haut"
   - Animation des barres de compétences à l'apparition
   - Menu mobile + validation du formulaire de contact
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const backToTopBtn = document.getElementById("back-to-top");
    const skillsSection = document.getElementById("competences");
    const contactForm = document.getElementById("contact-form");

    // 1. Mode sombre / clair sauvegardé dans localStorage
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Mode clair";
        themeToggle.setAttribute("aria-label", "Activer le mode clair");
    }

    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("cv-theme", isDark ? "dark" : "light");
        themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Activer le mode clair" : "Activer le mode sombre"
        );
    });

    // 2. Menu mobile
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // 3. Bouton "Retour en haut"
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 4. Animation des barres de compétences au défilement
    if ("IntersectionObserver" in window && skillsSection) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        skillsSection.classList.add("skills-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );
        observer.observe(skillsSection);
    } else if (skillsSection) {
        skillsSection.classList.add("skills-visible");
    }

    // 5. Validation côté client du formulaire de contact
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.getElementById("contact-name");
        const emailInput = document.getElementById("contact-email");
        const messageInput = document.getElementById("contact-message");
        const errorName = document.getElementById("error-name");
        const errorEmail = document.getElementById("error-email");
        const errorMessage = document.getElementById("error-message");
        const statusEl = document.getElementById("form-status");

        errorName.textContent = "";
        errorEmail.textContent = "";
        errorMessage.textContent = "";
        statusEl.textContent = "";

        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nameInput.value.trim().length < 2) {
            errorName.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
            isValid = false;
        }

        if (!emailRegex.test(emailInput.value.trim())) {
            errorEmail.textContent = "Veuillez saisir une adresse e-mail valide.";
            isValid = false;
        }

        if (messageInput.value.trim().length < 10) {
            errorMessage.textContent = "Votre message doit contenir au moins 10 caractères.";
            isValid = false;
        }

        if (isValid) {
            statusEl.textContent =
                "Merci " + nameInput.value.trim() + " ! Votre message a bien été enregistré.";
            contactForm.reset();
        }
    });
});
