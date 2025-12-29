function validerFormulaire() {
    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message");

    if (nom === "" || email === "") {
        message.style.color = "red";
        message.textContent = "Tous les champs sont obligatoires";
        return false;
    }

    message.style.color = "green";
    message.textContent = "Formulaire envoyé avec succès";
    return false;
}
