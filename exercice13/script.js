let valeur = 0;
let interval;

function demarrer() {
    clearInterval(interval);
    valeur = 0;
    document.getElementById("bar").style.width = "0%";

    interval = setInterval(() => {
        valeur++;
        document.getElementById("bar").style.width = valeur + "%";
        if (valeur >= 100) clearInterval(interval);
    }, 50);
}
