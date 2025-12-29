function toggleTexte() {
    let texte = document.getElementById("texte");
    let bouton = document.querySelector("button");

    if (texte.style.display === "none") {
        texte.style.display = "block";
        bouton.textContent = "Masquer";
    } else {
        texte.style.display = "none";
        bouton.textContent = "Afficher";
    }
}
