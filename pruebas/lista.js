const ListaEnlazada = require('../src/ListaEnlazadas');

const vacunacion = {
    fecha: "02/02",
    motivo: "Vacunación",
    costo: 85000
};

const control = {
    fecha: "15/03",
    motivo: "Control de peso",
    costo: 40000
};

const limpieza = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    costo: 150000
};

const desparasitacion = {
    fecha: "10/01",
    motivo: "Desparasitación",
    costo: 30000
};

const assert = require('node:assert');

function verificarLista(lista, cabezaEsperada, colaEsperada, tamanioEsperada, descripcion) {
    
    assert.strictEqual(
        lista.cabeza?.dato.motivo ?? null,
        cabezaEsperada
    );
    assert.strictEqual(
        lista.cola?.dato.motivo ?? null,
        colaEsperada
    );
    assert.strictEqual(
        lista.obtenerTamanio(),
        tamanioEsperada
    )

    assert.strictEqual(
        lista.estaVacia(),
        tamanioEsperada === 0
    )
    console.log("Prueba superada: ", descripcion);
}

console.log("\n Agregar al final")

// Caso 1: Lista vacía
const listaFinal1 = new ListaEnlazada();
verificarLista(listaFinal1, null, null, 0,  "Caso 1: Lista vacía");
listaFinal1.agregarAlFinal(vacunacion);
verificarLista(listaFinal1, "Vacunación", "Vacunación",1, "Después de agregar vacunación");

// Caso 2: Lista con un nodo
listaFinal1.agregarAlFinal(control);
verificarLista(listaFinal1, "Vacunación", "Control de peso", 2, "Segundo nodo");

// Caso 3: Lista con varios nodos
listaFinal1.agregarAlFinal(limpieza);
verificarLista(listaFinal1, "Vacunación", "Limpieza dental", 3, "Tercer nodo");

console.log("\n Agregar al inicio")

//Lista vacía
const listaInicio1 = new ListaEnlazada();
verificarLista(listaInicio1, null, null, 0, "Lista vacía");
listaInicio1.agregarAlInicio(vacunacion);
verificarLista(listaInicio1, "Vacunación", "Vacunación", 1, "Primer nodo");

//Lista con nodo
listaInicio1.agregarAlInicio(control);
verificarLista(listaInicio1, "Control de peso", "Vacunación", 2, "Segundo nodo");

//Lista con varios nodos
listaInicio1.agregarAlInicio(desparasitacion);
verificarLista(listaInicio1, "Desparasitación", "Vacunación", 3, "Tercer nodo");

console.log("\nPrueba del callback:");

listaFinal1.recorrer((dato) => {
    console.log(dato.motivo);
});