function calculer(op) {
    let a = parseFloat(document.getElementById("n1").value);
    let b = parseFloat(document.getElementById("n2").value);
    let r = document.getElementById("resultat");

    if (isNaN(a) || isNaN(b)) {
        r.textContent = "Veuillez saisir deux nombres";
        return;
    }

    let resultat;
    if (op === "+") resultat = a + b;
    if (op === "-") resultat = a - b;
    if (op === "*") resultat = a * b;
    if (op === "/") resultat = b !== 0 ? a / b : "Division impossible";

    r.textContent = "Résultat : " + resultat;
}
