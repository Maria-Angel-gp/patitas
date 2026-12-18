const Nodo = require('../src/Nodo');

const atencio1 = {
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const atencion2 = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const atencion3 = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

const nodo1 = new Nodo(atencio1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

//agregamos la cabeza de la lista

const cabeza = nodo1;

let actual = cabeza;

while (actual !== null) {
    console.log("Fecha", actual.dato.fecha);
    console.log("Motivo: ", actual.dato.motivo);
    console.log("Veterinario:", actual.dato.veterinario);
    console.log("Costo: ", actual.dato.costo);

    console.log("------------------");
    actual = actual.siguiente;
}

let costoTotal = 0;

actual = cabeza;

while (actual !== null) {
    costoTotal = costoTotal + actual.dato.costo;
    actual = actual.siguiente;
}
console.log("Costo total del historial: ", costoTotal);

nodo1.siguiente = null

console.log("Recorrido después de perder el enlace");
actual = cabeza;

while (actual!== null) {
    console.log(actual.dato.motivo);
    actual = actual.siguiente;
}

//---------