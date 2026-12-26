"use strict";

const btnMenu = document.querySelector("#btn-menu");
const menuPrincipal = document.querySelector("#menu-principal");
const liensNav = document.querySelectorAll(".lien-nav");

btnMenu.addEventListener("click", function () {
    menuPrincipal.classList.toggle("ouverte");
});

for (const lien of liensNav) {
    lien.addEventListener("click", function () {
        menuPrincipal.classList.remove("ouverte");
    });
}

const formulaire = document.querySelector("#form-reservation");
const champNom = document.querySelector("#nom");
const champDate = document.querySelector("#date");
const champPersonnes = document.querySelector("#personnes");
const messageRetour = document.querySelector("#message-reservation");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = champNom.value.trim();
    const dateValeur = champDate.value;
    const nbPersonnes = Number(champPersonnes.value);

    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);
    const dateChoisie = new Date(dateValeur);

    if (nom.length < 2) {
        messageRetour.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
        messageRetour.className = "message-retour erreur";
        return;
    }

    if (dateValeur === "" || Number.isNaN(dateChoisie.getTime()) || dateChoisie < aujourdhui) {
        messageRetour.textContent = "Veuillez choisir une date valide (aujourd'hui ou ultérieure).";
        messageRetour.className = "message-retour erreur";
        return;
    }

    if (!Number.isInteger(nbPersonnes) || nbPersonnes < 1 || nbPersonnes > 12) {
        messageRetour.textContent = "Veuillez indiquer un nombre de personnes entre 1 et 12.";
        messageRetour.className = "message-retour erreur";
        return;
    }

    const dateFormatee = dateChoisie.toLocaleDateString("fr-FR");
    messageRetour.textContent = `Merci ${nom} ! Votre table pour ${nbPersonnes} personne(s) le ${dateFormatee} est réservée.`;
    messageRetour.className = "message-retour succes";
    formulaire.reset();
});