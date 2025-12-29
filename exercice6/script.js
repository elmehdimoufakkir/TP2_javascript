function toggleMenu() {
    let menu = document.getElementById("menu-list");
    menu.style.maxHeight = menu.style.maxHeight ? null : menu.scrollHeight + "px";
}
