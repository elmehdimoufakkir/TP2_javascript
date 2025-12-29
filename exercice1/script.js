function changerCouleur() {
    let box = document.getElementById("box");
    let couleurs = ["#e74c3c", "#8e44ad", "#f39c12", "#16a085", "#2ecc71"];
    let couleur = couleurs[Math.floor(Math.random() * couleurs.length)];
    box.style.backgroundColor = couleur;
}
