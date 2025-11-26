// Guardar resumen
function guardarResumen() {
    let texto = document.getElementById("textoResumen").value;
    if (texto.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = texto;

    document.getElementById("listaResumenes").appendChild(li);

    document.getElementById("textoResumen").value = "";
}

// Guardar pregunta
function guardarPregunta() {
    let texto = document.getElementById("textoPregunta").value;
    if (texto.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = texto;

    document.getElementById("listaPreguntas").appendChild(li);

    document.getElementById("textoPregunta").value = "";
}

// Agregar video de YouTube
function agregarVideo() {
    let link = document.getElementById("linkVideo").value;
    if (link.trim() === "") return;

    let container = document.getElementById("videosContainer");

    let iframe = document.createElement("iframe");
    iframe.width = "560";
    iframe.height = "315";
    iframe.src = link.replace("watch?v=", "embed/");
    iframe.allowFullscreen = true;

    container.appendChild(iframe);

    document.getElementById("linkVideo").value = "";
}
