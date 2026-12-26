"use strict";

const SCORE_OBJECTIF = 5;
const choixPossibles = ["pierre", "feuille", "ciseaux"];

let scoreJoueur = 0;
let scoreOrdi = 0;
let numeroManche = 0;
let partieTerminee = false;

const btnPierre = document.querySelector("#btn-pierre");
const btnFeuille = document.querySelector("#btn-feuille");
const btnCiseaux = document.querySelector("#btn-ciseaux");
const btnRejouer = document.querySelector("#btn-rejouer");
const scoreJoueurEl = document.querySelector("#score-joueur");
const scoreOrdiEl = document.querySelector("#score-ordi");
const detailsMancheEl = document.querySelector("#details-manche");
const annonceResultatEl = document.querySelector("#annonce-resultat");
const listeHistoriqueEl = document.querySelector("#liste-historique");

function choixOrdinateur() {
    const index = Math.floor(Math.random() * choixPossibles.length);
    return choixPossibles[index];
}

function determinerVainqueur(joueur, ordi) {
    if (joueur === ordi) {
        return "egalite";
    }
    if (
        (joueur === "pierre" && ordi === "ciseaux") ||
        (joueur === "feuille" && ordi === "pierre") ||
        (joueur === "ciseaux" && ordi === "feuille")
    ) {
        return "joueur";
    }
    return "ordi";
}

function animerScore(element) {
    element.classList.add("anime");
    setTimeout(function () {
        element.classList.remove("anime");
    }, 250);
}

function ajouterHistorique(texte) {
    const li = document.createElement("li");
    li.textContent = texte;
    listeHistoriqueEl.appendChild(li);
}

function jouerManche(choixJoueur) {
    if (partieTerminee) {
        return;
    }

    numeroManche++;
    const ordi = choixOrdinateur();
    const issue = determinerVainqueur(choixJoueur, ordi);

    detailsMancheEl.textContent = `Manche ${numeroManche} — Vous : ${choixJoueur} | Ordinateur : ${ordi}`;

    let texteIssue = "";
    if (issue === "joueur") {
        scoreJoueur++;
        scoreJoueurEl.textContent = scoreJoueur;
        animerScore(scoreJoueurEl);
        annonceResultatEl.textContent = "Gagné pour cette manche !";
        texteIssue = "Gagné";
    } else if (issue === "ordi") {
        scoreOrdi++;
        scoreOrdiEl.textContent = scoreOrdi;
        animerScore(scoreOrdiEl);
        annonceResultatEl.textContent = "Perdu pour cette manche !";
        texteIssue = "Perdu";
    } else {
        annonceResultatEl.textContent = "Égalité !";
        texteIssue = "Égalité";
    }

    ajouterHistorique(`Manche ${numeroManche} : ${choixJoueur} vs ${ordi} -> ${texteIssue}`);

    if (scoreJoueur >= SCORE_OBJECTIF) {
        partieTerminee = true;
        annonceResultatEl.textContent = `Victoire finale du Joueur (${scoreJoueur} à ${scoreOrdi}) !`;
    } else if (scoreOrdi >= SCORE_OBJECTIF) {
        partieTerminee = true;
        annonceResultatEl.textContent = `Victoire finale de l'Ordinateur (${scoreOrdi} à ${scoreJoueur}) !`;
    }
}

function reinitialiserJeu() {
    scoreJoueur = 0;
    scoreOrdi = 0;
    numeroManche = 0;
    partieTerminee = false;

    scoreJoueurEl.textContent = "0";
    scoreOrdiEl.textContent = "0";
    detailsMancheEl.textContent = "En attente d'un premier coup...";
    annonceResultatEl.textContent = "";
    listeHistoriqueEl.innerHTML = "";
}

btnPierre.addEventListener("click", function () {
    jouerManche("pierre");
});

btnFeuille.addEventListener("click", function () {
    jouerManche("feuille");
});

btnCiseaux.addEventListener("click", function () {
    jouerManche("ciseaux");
});

btnRejouer.addEventListener("click", reinitialiserJeu);