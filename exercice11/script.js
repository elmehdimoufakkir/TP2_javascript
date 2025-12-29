function filtrer() {
    let valeur = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("#productList li");

    items.forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(valeur) ? "block" : "none";
    });
}
