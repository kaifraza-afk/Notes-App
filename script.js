let notes = JSON.parse(localStorage.getItem("notes")) || [];

let saveButton = document.getElementById("save-btn");


saveButton.addEventListener("click", function (e) {
    let title = document.getElementById("note-title").value;
    let content = document.getElementById("task-area").value;
    if(title === "" || content === "") return;
    notes.push({ id: Date.now(), title, content });
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
    document.getElementById("note-title").value = "";
    document.getElementById("task-area").value = "";
})

function renderNotes() {
    let container = document.getElementById("notes-container");
    container.innerHTML = "";
    notes.forEach(element => {
        let content = document.createElement("div");
        content.textContent = element.title;
        container.appendChild(content);
        let para=document.createElement("p");
        para.textContent=element.content;
        content.appendChild(para);
        let button = document.createElement("button");
        button.textContent = "Delete";
        content.appendChild(button);
        button.addEventListener("click", function () {
            notes = notes.filter(n => n.id !== element.id);
            localStorage.setItem("notes", JSON.stringify(notes));
            renderNotes();
        })
    });
}

renderNotes();