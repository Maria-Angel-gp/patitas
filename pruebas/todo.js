const Nodo = require("../src/estructuras/Nodo.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazadas.js");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");

const catalogo = require("../src/dominio/catalogo");

const {
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/analisisCatalogo");


let aprobadas = 0;
let falladas = 0;

function probar(nombre, condicion) {
    if (condicion) {
        console.log(`OK - ${nombre}`);
        aprobadas++;
    } else {
        console.log(`FALLA - ${nombre}`);
        falladas++;
    }
}

console.log("=== Pruebas finales del Motor Patitas v1.0 ===\n");

// 1. NODO
console.log("1. PRUEBAS DE NODO");

const n1 = new Nodo("Lola");
const n2 = new Nodo("Toby");

n1.siguiente = n2;

probar(
    "Nodo (normal): enlaza correctamente dos nodos",
    n1.dato === "Lola" && n1.siguiente.dato === "Toby"
);

probar(
    "Nodo (borde): el siguiente nodo inicia en null",
    n2.siguiente === null
);

// 2. LISTA ENLAZADA
console.log("\n2. PRUEBAS DE LISTA ENLAZADA");

const lista = new ListaEnlazada();

lista.agregarAlFinal("Vacunación");
lista.agregarAlFinal("Control de peso");
lista.agregarAlInicio("Consulta general");

probar(
    "Lista (normal): inserta, busca y calcula el tamaño",
    JSON.stringify(lista.aArreglo()) ===
        JSON.stringify([
            "Consulta general",
            "Vacunación",
            "Control de peso"
        ]) &&
        lista.buscar(x => x === "Vacunación") === "Vacunación" &&
        lista.obtenerTamanio() === 3 &&
        lista.tamanioRecursivo() === 3
);

const eliminado = lista.eliminar(x => x === "Control de peso");

const listaVacia = new ListaEnlazada();

probar(
    "Lista (borde): elimina el último nodo y controla lista vacía",
    eliminado === "Control de peso" &&
        lista.cola.dato === "Vacunación" &&
        lista.cola.siguiente === null &&
        listaVacia.eliminar(x => x === "Lola") === null
);

// 3. COLA
console.log("\n3. PRUEBAS DE COLA");

const cola = new Cola();

cola.encolar("Toby");
cola.encolar("Max");

probar(
    "Cola (normal): respeta FIFO",
    cola.verFrente() === "Toby" &&
        cola.desencolar() === "Toby" &&
        cola.desencolar() === "Max" &&
        cola.tamanio() === 0
);

probar(
    "Cola (borde): desencolar vacía devuelve null",
    cola.desencolar() === null &&
        cola.frente === null &&
        cola.final === null
);

// 4. PILA
console.log("\n4. PRUEBAS DE PILA");

const pila = new Pila();

pila.apilar("Agregar atención A");
pila.apilar("Eliminar atención B");

probar(
    "Pila (normal): respeta LIFO",
    pila.verTope() === "Eliminar atención B" &&
        pila.desapilar() === "Eliminar atención B" &&
        pila.desapilar() === "Agregar atención A" &&
        pila.tamanio() === 0
);

probar(
    "Pila (borde): desapilar y consultar tope en pila vacía",
    pila.desapilar() === null &&
        pila.verTope() === null
);

// 5. REGISTRO CLÍNICO
console.log("\n5. PRUEBAS DE REGISTRO CLÍNICO");

const registro = new RegistroClinico();

// Historial de Lola
registro.registrarAtencion("Lola", {
    motivo: "Vacunación",
    fecha: "02/02",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    motivo: "Control de peso",
    fecha: "15/03",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    motivo: "Limpieza dental",
    fecha: "20/05",
    costo: 150000
});

// Historial de Toby
registro.registrarAtencion("Toby", {
    motivo: "Consulta por cojera",
    fecha: "10/01",
    costo: 60000
});

const historialLola = registro.historiales.get("Lola");

probar(
    "Registro (normal): registra las tres atenciones de Lola",
    historialLola !== undefined &&
        historialLola.obtenerTamanio() === 3 &&
        historialLola.costoTotalRecursivo() === 275000
);

probar(
    "Registro (borde): mascota inexistente no tiene historial",
    registro.historiales.get("NoExiste") === undefined
);

// 6. RECEPCIÓN
console.log("\n6. PRUEBAS DE RECEPCIÓN");

const recepcion = new Recepcion();

recepcion.registrarLlegada({
    mascota: "Max",
    tipo: "General"
});

recepcion.registrarLlegada({
    mascota: "Luna",
    tipo: "Urgencia"
});

probar(
    "Recepción (normal): atiende primero la urgencia",
    recepcion.llamarSiguiente().mascota === "Luna" &&
        recepcion.llamarSiguiente().mascota === "Max"
);

probar(
    "Recepción (borde): sala vacía devuelve null",
    recepcion.llamarSiguiente() === null
);

// 7. EDITOR
console.log("\n7. PRUEBAS DE EDITOR");

const registroEditor = new RegistroClinico();
const editor = new Editor(registroEditor);

editor.agregar("Toby", {
    motivo: "Consulta por cojera",
    costo: 60000
});

editor.agregar("Toby", {
    motivo: "Radiografía",
    costo: 120000
});

editor.deshacer();
editor.rehacer();

const historialToby = registroEditor.historiales.get("Toby");

probar(
    "Editor (normal): deshacer y rehacer restauran las atenciones",
    historialToby.obtenerTamanio() === 2
);

editor.deshacer();

editor.agregar("Toby", {
    motivo: "Vacunación",
    costo: 85000
});

probar(
    "Editor (borde): una acción nueva invalida rehacer",
    editor.rehacer() === false &&
        registroEditor.historiales.get("Toby").obtenerTamanio() === 2
);

// 8. CATÁLOGO RECURSIVO
// 8. CATÁLOGO RECURSIVO
console.log("\n8. PRUEBAS DE CATÁLOGO");

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

console.log("\n--- Diagnóstico del catálogo ---");

console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

console.log("Ruta de Gata:", rutaDeServicio(catalogo, "Gata"));

console.log("Precio del paquete:", precioPaquete(cirugias));

console.log(
    "Servicios en rango:",
    serviciosEnRango(catalogo, 80000, 150000)
);
probar(
    "Catálogo (normal): conteo, profundidad, ruta y paquete",
    contarServicios(catalogo) === 10 &&
        profundidad(catalogo) === 4 &&
        JSON.stringify(
            rutaDeServicio(catalogo, "Gata")
        ) === JSON.stringify([
            "Patitas",
            "Cirugías",
            "Esterilización",
            "Gata"
        ]) &&
        precioPaquete(cirugias) === 702000 &&
        serviciosEnRango(catalogo, 80000, 150000).length === 6
);

probar(
    "Catálogo (borde): servicio inexistente devuelve null",
    buscarServicio(catalogo, "Peluquería") === null &&
        rutaDeServicio(catalogo, "Peluquería") === null
);

// RESULTADO FINAL
console.log("\n==========================================");
console.log(`Resultado final: ${aprobadas} OK, ${falladas} FALLA`);
console.log("==========================================");

if (falladas > 0) {
    process.exit(1);
}


