// contact.js - validation du formulaire de contact (Membre C)
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("form-contact");
  if (!form) return;

  var succes = document.getElementById("succes");

  var champs = [
    { id: "nom", vide: "Veuillez saisir votre nom." },
    { id: "email", vide: "Veuillez saisir votre adresse email." },
    { id: "message", vide: "Veuillez écrire votre message." }
  ];

  function emailValide(valeur) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur);
  }

  function afficherErreur(input, texte) {
    input.classList.add("invalide");
    document.getElementById("erreur-" + input.id).textContent = texte;
  }

  function effacerErreur(input) {
    input.classList.remove("invalide");
    document.getElementById("erreur-" + input.id).textContent = "";
  }

  function validerChamp(champ) {
    var input = document.getElementById(champ.id);
    var valeur = input.value.trim();

    if (valeur === "") {
      afficherErreur(input, champ.vide);
      return false;
    }
    if (champ.id === "email" && !emailValide(valeur)) {
      afficherErreur(input, "Adresse email invalide (ex. nom@mail.com).");
      return false;
    }
    effacerErreur(input);
    return true;
  }

  // Efface l'erreur dès que l'utilisateur recommence à écrire
  champs.forEach(function (champ) {
    document.getElementById(champ.id).addEventListener("input", function () {
      effacerErreur(this);
      succes.textContent = "";
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    succes.textContent = "";

    var toutValide = true;
    champs.forEach(function (champ) {
      if (!validerChamp(champ)) toutValide = false;
    });

    if (toutValide) {
      succes.textContent = "Merci ! Votre message a bien été envoyé.";
      form.reset();
    }
  });
});
