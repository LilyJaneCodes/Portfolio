// ========================================
// 1. MENU DE NAVIGATION
// ========================================

const menuToggle = document.querySelector(".header__toggle");
const headerNav = document.querySelector(".header__nav");
const navLinks = document.querySelectorAll(".header__list a");

// Ouverture et fermeture du menu mobile
if (menuToggle && headerNav) {

    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isExpanded));

        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Ouvrir le menu" : "Fermer le menu"
        );

        headerNav.classList.toggle("is-open", !isExpanded);
    });

    // Fermeture après un clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            headerNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        });
    });

    // Fermeture avec la touche Échap
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            headerNav.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
            menuToggle.focus();
        }
    });
}

// ========================================
// 2. INTERACTIONS
// ========================================

// Animations au scroll

// Interactions avec les cartes projets

// Interactions avec les compétences

// ========================================
// 3. FORMULAIRE DE CONTACT
// ========================================

// Initialisation d'EmailJS
emailjs.init({
  publicKey: "nwJXfXXACN-bVlGED"
});

// Récupération du formulaire
const contactForm = document.querySelector(".contact__form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const submitButton = contactForm.querySelector("button[type='submit']");

  submitButton.disabled = true;
  submitButton.textContent = "Envoi en cours...";

  emailjs.sendForm(
    "service_9neut0p",
    "template_fwxyjxl",
    contactForm
  )
  .then(() => {
    alert("Votre message a bien été envoyé ! Merci pour votre intérêt.");
    contactForm.reset();
  })
  .catch((error) => {
    console.error("Erreur EmailJS :", error);
    alert("Une erreur est survenue. Merci de réessayer.");
  })
  .finally(() => {
    submitButton.disabled = false;
    submitButton.textContent = "Envoyer le message";
  });
});