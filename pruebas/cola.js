
const assert = require('node:assert');
const Cola = require('../src/Cola');
const cola = new Cola();
// Crear cinco turnos
const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:05",
        motivo: "Consulta"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:10",
        motivo: "Esterilización"
    },
    {
        mascota: "Max",
        tutor: "Pedro",
        horaLlegada: "08:15",
        motivo: "Control"
    },
    {
        mascota: "Luna",
        tutor: "Sofía",
        horaLlegada: "08:20",
        motivo: "Vacunación"
    }
];

// PRUEBA 1: Cola vacía
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.verFrente(), null);
assert.strictEqual(cola.desencolar(), null);

console.log("Prueba 1 superada: cola vacía");

// PRUEBA 2: Encolar los cinco turnos
turnos.forEach((turno) => {
    cola.encolar(turno);
});

assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.estaVacia(), false);
assert.strictEqual(cola.verFrente().mascota, "Lola");

console.log("Prueba 2 superada: cinco turnos encolados");

// PRUEBA 3: Consultar el frente sin eliminarlo
const frenteAntes = cola.verFrente();

assert.strictEqual(frenteAntes.mascota, "Lola");
assert.strictEqual(cola.tamanio(), 5);

console.log("Prueba 3 superada: consultar frente");

// PRUEBA 4: Desencolar y comprobar el orden FIFO
const ordenEsperado = ["Lola", "Toby", "Mía", "Max", "Luna"];

ordenEsperado.forEach((mascota) => {
    const turnoAtendido = cola.desencolar();
    assert.strictEqual(turnoAtendido.mascota, mascota);
    console.log("Turno atendido:", turnoAtendido.mascota);
});

assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.estaVacia(), true);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);

console.log("Prueba 4 superada: orden FIFO");

// PRUEBA 5: Desencolar una cola vacía
assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);

console.log("Prueba 5 superada: desencolar cola vacía");

console.log("\nTodas las pruebas fueron superadas.");


console.log("\n========== COMPARACIÓN DE RENDIMIENTO ==========");
const cantidadTurnos = 100000;

// Crear los datos antes de iniciar la medición
const turnosPrueba = [];
for (let i = 1; i <= cantidadTurnos; i++) {
    turnosPrueba.push({
        mascota: `Mascota ${i}`,
        tutor: `Tutor ${i}`,
        horaLlegada: "09:00",
        motivo: "Consulta"
    });
}

// IMPLEMENTACIÓN CON COLA ENLAZADA

const colaPrueba = new Cola();
console.time("Cola enlazada - Encolar");

for (const turno of turnosPrueba) {
    colaPrueba.encolar(turno);
}
console.timeEnd("Cola enlazada - Encolar");
console.time("Cola enlazada - Desencolar");

while (!colaPrueba.estaVacia()) {
    colaPrueba.desencolar();
}

console.timeEnd("Cola enlazada - Desencolar");

// IMPLEMENTACIÓN CON ARREGLO

const arreglo = [];
console.time("Arreglo - Encolar con push");

for (const turno of turnosPrueba) {
    arreglo.push(turno);
}

console.timeEnd("Arreglo - Encolar con push");
console.time("Arreglo - Desencolar con shift");

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("Arreglo - Desencolar con shift");
