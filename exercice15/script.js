let body = document.body;
let button = document.getElementById("toggle");
let theme = localStorage.getItem("theme") || "light";

body.className = theme;
button.textContent = theme === "dark" ? "Activer le Thème Clair" : "Activer le Thème Sombre";

button.onclick = () => {
    body.className = body.className === "light" ? "dark" : "light";
    localStorage.setItem("theme", body.className);
    button.textContent = body.className === "dark" ? "Activer le Thème Clair" : "Activer le Thème Sombre";
};
