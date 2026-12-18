const Cola = require('./src/estructuras/Cola');
const RegistroClinico = require('./src/dominio/RegistroClinico');
const Editor = require('./src/dominio/Editor');
const catalogo = require('./src/dominio/catalogo');
const Nodo = require("./src/estructuras/Nodo");
const ListaEnlazada = require("./src/estructuras/ListaEnlazadas");
const Pila = require("./src/estructuras/Pila");

// Módulos del sistema
const Recepcion = require("./src/dominio/Recepcion");
// Funciones recursivas del catálogo
const {
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("./src/analisisCatalogo");


function mostrarTitulo(titulo) {
    console.log("\n============================================");
    console.log(titulo);
    console.log("============================================");
}

function mostrarAtencion(atencion) {
    console.log(`${atencion.servicio} | ${atencion.fecha} | $${atencion.costo}`);
}
function demostrarCatalogo() {

    mostrarTitulo("1. CATÁLOGO DE SERVICIOS");
    console.log("Total de servicios:", contarServicios(catalogo));
    console.log("Profundidad del catálogo:", profundidad(catalogo));
    console.log("\nEstructura del catálogo:");
    listarCatalogo(catalogo);
    console.log("\nBúsqueda de servicio:");
    const servicio = buscarServicio(catalogo, "Gata");
    console.log(servicio);
    console.log("\nRuta del servicio Gata:");
    const ruta = rutaDeServicio(catalogo, "Gata");
    console.log(ruta.join(" -> "));
    console.log("\nServicios entre $80.000 y $150.000:");
    const servicios = serviciosEnRango(catalogo, 80000, 150000);
    servicios.forEach(servicio => {
        console.log(`${servicio.nombre}: $${servicio.precio}`);
    });
    console.log("\nPrecio del paquete de Cirugías:");
    function buscarCategoria(categoria, nombre) {
        if (!categoria) return null
        if (categoria.nombre === nombre) {
            return categoria;
        }
        for (const subcategoria of categoria.subcategorias || []) {
            const resultado = buscarCategoria(subcategoria, nombre);
            if (resultado) return resultado;
        }

        return null;
    }

    const cirugias = buscarCategoria(catalogo, "Cirugías");

    if (cirugias) {
        console.log(`$${precioPaquete(cirugias)}`);
    }
}

function demostrarRecepcion() {

    mostrarTitulo("2. RECEPCIÓN DE MASCOTAS");

    const recepcion = new Recepcion();

    // Registrar llegadas
    const llegadas = [
        { mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
        { mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
        { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
        { mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
        { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
        { mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
        { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
    ];

    llegadas.forEach(turno => {
        recepcion.registrarLlegada(turno);
        console.log(`Llegó ${turno.mascota} - ${turno.tipo}`);
    });

    console.log("\nOrden de atención según prioridad:");

    let siguiente;
    let numero = 1;

    while ((siguiente = recepcion.llamarSiguiente()) !== null) {
        console.log(
            `${numero}. ${siguiente.mascota} - ${siguiente.tipo} - ${siguiente.motivo}`
        );

        numero++;
    }
}

function demostrarHistoriales() {

    mostrarTitulo("3. REGISTROS CLÍNICOS");

    const registro = new RegistroClinico();

    // Historial de Lola
    registro.registrarAtencion("Lola", {
        servicio: "Vacunación",
        fecha: "02/02",
        costo: 85000
    });

    registro.registrarAtencion("Lola", {
        servicio: "Control de peso",
        fecha: "15/03",
        costo: 40000
    });

    registro.registrarAtencion("Lola", {
        servicio: "Limpieza dental",
        fecha: "20/05",
        costo: 150000
    });

    // Historial de Toby
    registro.registrarAtencion("Toby", {
        servicio: "Consulta por cojera",
        fecha: "10/01",
        costo: 60000
    });

    registro.registrarAtencion("Toby", {
        servicio: "Radiografía",
        fecha: "12/01",
        costo: 120000
    });

    registro.registrarAtencion("Toby", {
        servicio: "Vacunación",
        fecha: "05/04",
        costo: 85000
    });

    // Historial de Mía
    registro.registrarAtencion("Mía", {
        servicio: "Esterilización",
        fecha: "18/02",
        costo: 280000
    });

    registro.registrarAtencion("Mía", {
        servicio: "Control posquirúrgico",
        fecha: "25/02",
        costo: 0
    });

    // Mostrar historiales
    const mascotas = ["Lola", "Toby", "Mía"];

    mascotas.forEach(mascota => {

        console.log(`\nHistorial de ${mascota}:`);

        const historial = registro.historiales.get(mascota);
        let total = 0;

        historial.recorrer(atencion => {
            mostrarAtencion(atencion);
            total += atencion.costo;
        });

        console.log(`Total: $${total}`);
    });


    mostrarTitulo("4. EDITOR DE HISTORIALES");

    const editor = new Editor(registro);

    const nuevaAtencion = {
        servicio: "Consulta de seguimiento",
        fecha: "10/06",
        costo: 50000
    };

    console.log("\nAgregando una nueva atención a Lola...");

    editor.agregar("Lola", nuevaAtencion);

    console.log("Total de atenciones:", registro.historiales
        .get("Lola").obtenerTamanio());

    console.log("\nDeshaciendo acción...");

    editor.deshacer();

    console.log("Total de atenciones:", registro.historiales
        .get("Lola").obtenerTamanio());

    console.log("\nRehaciendo acción...");

    editor.rehacer();

    console.log("Total de atenciones:", registro.historiales
        .get("Lola").obtenerTamanio());
}


function iniciarDemo() {

    console.log("\n");
    console.log("********************************************");
    console.log("       MOTOR PATITAS v1.0");
    console.log("       DEMOSTRACIÓN GENERAL");
    console.log("********************************************");

    demostrarCatalogo();

    demostrarRecepcion();

    demostrarHistoriales();

    mostrarTitulo("FIN DE LA DEMOSTRACIÓN");

    console.log("Motor Patitas v1.0 ejecutado correctamente.");
}

iniciarDemo();

