"use strict";

const btnTheme = document.querySelector("#btn-theme");

btnTheme.addEventListener("click", function () {
    document.body.classList.toggle("mode-sombre");
    if (document.body.classList.contains("mode-sombre")) {
        btnTheme.textContent = "Mode clair";
    } else {
        btnTheme.textContent = "Mode sombre";
    }
});

const btnHaut = document.querySelector("#btn-haut");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        btnHaut.classList.add("visible");
    } else {
        btnHaut.classList.remove("visible");
    }
});

btnHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const barres = document.querySelectorAll(".niveau-barre");

setTimeout(function () {
    for (const barre of barres) {
        const valeur = barre.getAttribute("data-niveau");
        barre.style.width = valeur;
    }
}, 300);

const formContact = document.querySelector("#form-contact");
const champNom = document.querySelector("#nom");
const champEmail = document.querySelector("#email");
const champMessage = document.querySelector("#message");
const retourContact = document.querySelector("#retour-contact");

formContact.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = champNom.value.trim();
    const email = champEmail.value.trim();
    const message = champMessage.value.trim();
    const motifEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nom.length < 2) {
        retourContact.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
        retourContact.className = "message-retour erreur";
        return;
    }

    if (!motifEmail.test(email)) {
        retourContact.textContent = "Veuillez saisir une adresse e-mail valide.";
        retourContact.className = "message-retour erreur";
        return;
    }

    if (message.length < 10) {
        retourContact.textContent = "Votre message doit contenir au moins 10 caractères.";
        retourContact.className = "message-retour erreur";
        return;
    }

    retourContact.textContent = `Merci ${nom}, votre message a bien été envoyé !`;
    retourContact.className = "message-retour succes";
    formContact.reset();
});