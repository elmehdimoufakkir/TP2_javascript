let display = document.getElementById("display");

function add(val) {
    display.value += val;
}

function clearAll() {
    display.value = "";
}

function back() {
    display.value = display.value.slice(0, -1);
}

function calculer() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Erreur";
    }
}
