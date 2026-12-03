let reportes = JSON.parse(localStorage.getItem("reportes")) || [];

// Registrar reportes
document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let categoria = document.getElementById("categoria").value;
    let descripcion = document.getElementById("descripcion").value;

    let reporte = {
        id: Date.now(),
        categoria: categoria,
        descripcion: descripcion,
        estado: "Pendiente"
    };

    reportes.push(reporte);

    guardarReportes();
    mostrarReportes();

    this.reset();

    alert("Reporte registrado correctamente");
});

// Guardar reportes
function guardarReportes() {
    localStorage.setItem("reportes", JSON.stringify(reportes));
}

// Mostrar reportes
function mostrarReportes() {
    let lista = document.getElementById("listaReportes");
    let filtro = document.getElementById("filtro").value;

    lista.innerHTML = "";

    let filtrados = reportes.filter(reporte =>
        filtro === "Todos" || reporte.categoria === filtro
    );

    filtrados.forEach(reporte => {
        let elemento = document.createElement("div");

        let titulo = document.createElement("h3");
        titulo.textContent = reporte.categoria;

        let descripcion = document.createElement("p");
        descripcion.textContent = reporte.descripcion;

        let estado = document.createElement("p");
        estado.textContent = "Estado: " + reporte.estado;

        elemento.append(titulo, descripcion, estado);

        if (reporte.estado === "Pendiente") {
            let botonResolver = document.createElement("button");

            botonResolver.textContent = "Marcar como resuelto";

            botonResolver.onclick = function() {
                cambiarEstado(reporte.id);
            };

            elemento.appendChild(botonResolver);
        }

        let botonEliminar = document.createElement("button");

        botonEliminar.textContent = "Eliminar reporte";

        botonEliminar.onclick = function() {
            eliminarReporte(reporte.id);
        };

        elemento.appendChild(botonEliminar);
        lista.appendChild(elemento);
    });

    mostrarEstadisticas();
}

// Filtrar reportes
document.getElementById("filtro").addEventListener("change", mostrarReportes);

// Cambiar estado
function cambiarEstado(id) {
    let reporte = reportes.find(r => r.id === id);

    if (reporte) {
        reporte.estado = "Resuelto";
        guardarReportes();
        mostrarReportes();
    }
}

// Eliminar un reporte
function eliminarReporte(id) {
    if (confirm("¿Quieres eliminar este reporte?")) {
        reportes = reportes.filter(r => r.id !== id);

        guardarReportes();
        mostrarReportes();
    }
}

// Borrar todos los reportes
document.getElementById("borrarTodos").addEventListener("click", function() {
    if (confirm("¿Seguro que quieres borrar TODOS los reportes?")) {
        reportes = [];

        guardarReportes();
        mostrarReportes();

        alert("Todos los reportes fueron eliminados");
    }
});

// Estadísticas
function mostrarEstadisticas() {
    document.getElementById("total").textContent =
        "Total: " + reportes.length;

    document.getElementById("pendientes").textContent =
        "Pendientes: " +
        reportes.filter(r => r.estado === "Pendiente").length;

    document.getElementById("resueltos").textContent =
        "Resueltos: " +
        reportes.filter(r => r.estado === "Resuelto").length;
}

// Iniciar página
mostrarReportes();

/*Navegacion entre secciones*/
function mostrarSeccion(id) {
    document.querySelectorAll("section").forEach(function(seccion) {
        seccion.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

mostrarSeccion("inicio");