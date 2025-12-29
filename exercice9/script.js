function ajouterTache() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();
    if (text === "") return;

    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = text;

    let actions = document.createElement("div");
    actions.className = "actions";

    let doneBtn = document.createElement("button");
    doneBtn.textContent = "Fait";
    doneBtn.onclick = () => li.classList.toggle("done");

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer";
    deleteBtn.onclick = () => li.remove();

    actions.appendChild(doneBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
