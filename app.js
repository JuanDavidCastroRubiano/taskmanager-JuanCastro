let total = 0;
let completadas = 0;

const input = document.getElementById("tareaInput");
const categoria = document.getElementById("categoria");
const otra = document.getElementById("otraCategoria");
const lista = document.getElementById("listaTareas");
const error = document.getElementById("error");

categoria.addEventListener("change", () => {
    if (categoria.value === "otra") {
        otra.style.display = "block";
    } else {
        otra.style.display = "none";
    }
});

function obtenerEmoji(cat) {
    if (cat === "trabajo") return "💼";
    if (cat === "personal") return "🏠";
    if (cat === "estudio") return "📚";
    if (cat === "urgente") return "🚨";
    return "📌";
}

function agregarTarea() {
    const texto = input.value.trim();

    if (texto === "") {
        error.textContent = "⚠️ Escribe una tarea";
        return;
    }

    error.textContent = "";

    let cat = categoria.value;
    if (cat === "otra") {
        cat = otra.value || "otro";
    }

    const emoji = obtenerEmoji(cat);

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${emoji} ${texto}</span>
        <div class="acciones">
            <button onclick="marcarHecha(this)">✔ Hecha</button>
            <button onclick="marcarUrgente(this)">⚠ Urgente</button>
            <button onclick="eliminarTarea(this)">❌ Eliminar</button>
        </div>
    `;

    lista.appendChild(li);

    total++;
    actualizarContador();

    console.log("Tarea agregada:", texto);

    input.value = "";
}

function marcarHecha(btn) {
    const li = btn.parentElement.parentElement;

    if (!li.classList.contains("hecha")) {
        li.classList.add("hecha");
        completadas++;
    } else {
        li.classList.remove("hecha");
        completadas--;
    }

    actualizarContador();
}

function marcarUrgente(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle("urgente");
}

function eliminarTarea(btn) {
    const li = btn.parentElement.parentElement;

    const ok = confirm("¿Eliminar esta tarea?");
    if (!ok) return;

    if (li.classList.contains("hecha")) {
        completadas--;
    }

    li.remove();
    total--;

    actualizarContador();
}

function actualizarContador() {
    document.getElementById("total").textContent = total;
    document.getElementById("completadas").textContent = completadas;
}

document.getElementById("limpiarBtn").addEventListener("click", () => {
    const hechas = document.querySelectorAll(".hecha");

    if (hechas.length === 0) {
    alert("⚠️ Aún no has completado ninguna tarea");
    return;
}

    const ok = confirm(`¿Eliminar ${hechas.length} tareas completadas?`);
    if (!ok) return;

    hechas.forEach(t => t.remove());

    total -= hechas.length;
    completadas = 0;

    actualizarContador();
});