/* ==========================================================================
   Projet 2 : Restaurant Dar El Yasmin — Interactions JavaScript
   - Menu hamburger responsive
   - Filtrage des plats de la carte
   - Validation du formulaire de réservation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const dishCards = document.querySelectorAll(".dish-card");
    const reservationForm = document.getElementById("reservation-form");
    const dateInput = document.getElementById("res-date");

    // Empêcher la sélection d'une date passée dans le sélecteur
    const todayIso = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", todayIso);

    // 1. Menu hamburger mobile
    hamburger.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        hamburger.classList.toggle("active", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
        hamburger.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    // 2. Filtre par catégorie sur la carte
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.dataset.category;
            dishCards.forEach((card) => {
                const match = category === "all" || card.dataset.category === category;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    // 3. Validation du formulaire de réservation
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.getElementById("res-name");
        const phoneInput = document.getElementById("res-phone");
        const timeInput = document.getElementById("res-time");
        const guestsInput = document.getElementById("res-guests");

        const errName = document.getElementById("err-name");
        const errPhone = document.getElementById("err-phone");
        const errDate = document.getElementById("err-date");
        const errGuests = document.getElementById("err-guests");
        const confirmation = document.getElementById("reservation-confirmation");

        errName.textContent = "";
        errPhone.textContent = "";
        errDate.textContent = "";
        errGuests.textContent = "";
        confirmation.textContent = "";

        let isValid = true;
        const guests = Number(guestsInput.value);

        if (nameInput.value.trim().length < 2) {
            errName.textContent = "Veuillez indiquer votre nom.";
            isValid = false;
        }

        if (phoneInput.value.replace(/\D/g, "").length < 8) {
            errPhone.textContent = "Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).";
            isValid = false;
        }

        if (!dateInput.value || dateInput.value < todayIso) {
            errDate.textContent = "Veuillez choisir une date valide (aujourd'hui ou ultérieure).";
            isValid = false;
        }

        if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
            errGuests.textContent = "Le nombre de personnes doit être compris entre 1 et 20.";
            isValid = false;
        }

        if (isValid) {
            confirmation.textContent =
                "Réservation confirmée pour " +
                nameInput.value.trim() +
                " (" +
                guests +
                " personne(s)) le " +
                dateInput.value +
                " à " +
                timeInput.value +
                ". À bientôt chez Dar El Yasmin !";
            reservationForm.reset();
            guestsInput.value = "2";
        }
    });
});
