let dragged = null;

document.querySelectorAll(".item").forEach(item => {
    item.addEventListener("dragstart", e => {
        dragged = e.target;
    });
});

let dropZone = document.getElementById("dropZone");

dropZone.addEventListener("dragover", e => {
    e.preventDefault();
});

dropZone.addEventListener("drop", () => {
    if (dragged) dropZone.appendChild(dragged);
});
