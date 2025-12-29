function adapterLayout() {
    let largeur = window.innerWidth;
    let boxes = document.querySelector(".boxes");

    if (largeur < 600) {
        boxes.style.gridTemplateColumns = "1fr";
    } else if (largeur < 900) {
        boxes.style.gridTemplateColumns = "1fr 1fr";
    } else {
        boxes.style.gridTemplateColumns = "1fr 1fr 1fr 1fr";
    }
}

window.addEventListener("resize", adapterLayout);
adapterLayout();
