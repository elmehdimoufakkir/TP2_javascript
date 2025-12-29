let images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1020/600/400"
];

let index = 0;
let image = document.getElementById("image");

function suivant() {
    index = (index + 1) % images.length;
    image.src = images[index];
}

function precedent() {
    index = (index - 1 + images.length) % images.length;
    image.src = images[index];
}
