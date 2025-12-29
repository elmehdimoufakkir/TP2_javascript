let secondes = 0;
let time = document.getElementById("time");

setInterval(() => {
    secondes++;
    time.textContent = "Temps écoulé : " + secondes + " secondes";
}, 1000);
