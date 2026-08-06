const input = document.getElementById("tarea");
const botonAgregar = document.getElementById("agregar");
const lista = document.getElementById("lista");

botonAgregar.addEventListener("click", agregarTarea);

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        agregarTarea();
    }
});

function agregarTarea() {

    const texto = input.value.trim();

    if (texto === "") {
        alert("Por favor escribe una tarea.");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;
    span.classList.add("texto");

    span.addEventListener("click", function() {
        span.classList.toggle("completada");
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("eliminar");

    botonEliminar.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(botonEliminar);

    lista.appendChild(li);

    input.value = "";
    input.focus();
}