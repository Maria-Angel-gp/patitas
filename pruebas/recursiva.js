
const RegistroClinico = require('../src/RegistroClinico');
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", {
    motivo: "Vacunación",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    motivo: "Control de peso",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    motivo: "Limpieza dental",
    costo: 150000
});

registro.registrarAtencion("Toby", {
    motivo: "Consulta por cojera",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    motivo: "Radiografía",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    motivo: "Vacunación",
    costo: 85000
});

registro.registrarAtencion("Mía", {
    motivo: "Esterilización",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    motivo: "Control posquirúrgico",
    costo: 0
});

for (const mascota of ["Lola", "Toby", "Mía"]) {
    const historial = registro.historiales.get(mascota);
    let costoIterativo = 0;
    historial.recorrer(atencion => {
        costoIterativo += atencion.costo;
    });

    const busquedaIterativa = historial.buscar(atencion => atencion.motivo === "Vacunación");
    const busquedaRecursiva = historial.buscarRecursivo(atencion => atencion.motivo === "Vacunación");

    console.log(`\n---- ${mascota} ----`);
    console.log("Tamaño iterativo:", historial.obtenerTamanio());
    console.log("Tamaño recursivo:", historial.tamanioRecursivo());

    console.log("Costo iterativo:", costoIterativo);
    console.log("Costo recursivo:", historial.costoTotalRecursivo());

    console.log("Búsqueda iterativa:", busquedaIterativa);
    console.log("Búsqueda recursiva:", busquedaRecursiva);

    console.log("Historial en orden inverso:");
    historial.imprimirAlReves();
}


const ListaEnlazada = require('../src/estructuras/ListaEnlazadas');
const listaGrande = new ListaEnlazada();
console.log("\n---- PRUEBA DE 100.000 NODOS ----");

for (let i = 1; i <= 100000; i++) {
    listaGrande.agregarAlFinal({ motivo: `Atención ${i}`, costo: 1000 });
}

console.log("Tamaño iterativo:", listaGrande.obtenerTamanio());

try {
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
    if (error instanceof RangeError) {
        console.log("Error detectado:", error.message);
        console.log("La pila de llamadas alcanzó su límite.");
    } else {
        throw error;
    }
}

