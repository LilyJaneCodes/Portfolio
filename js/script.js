
// ========================================
// 1. MENU DE NAVIGATION
// ========================================

// Gestion du menu mobile

// Navigation entre les sections

// Mise en évidence de la section active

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