
const RegistroClinico = require('./RegistroClinico');
const registro = new RegistroClinico();
// HISTORIAL DE LOLA
registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// HISTORIAL DE TOBY
registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// HISTORIAL DE MÍA
registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});


function obtenerUltimaVacunacion(historial) {
    let fechaMasReciente = null;
    // Primero identificamos la fecha más reciente
    historial.recorrer((atencion) => {
        if (atencion.motivo === "Vacunación anual") {
            const [dia, mes] = atencion.fecha.split("/").map(Number);
            if (
                fechaMasReciente === null ||
                mes > fechaMasReciente.mes ||
                (mes === fechaMasReciente.mes && dia > fechaMasReciente.dia)
            ) {
                fechaMasReciente = { dia, mes };
            }
        }
    });
    if (fechaMasReciente === null) {
        return null;
    }
    // Después recuperamos el registro usando buscar()
    return historial.buscar((atencion) => {
        const [dia, mes] = atencion.fecha.split("/").map(Number);
        return (
            atencion.motivo === "Vacunación anual" &&
            dia === fechaMasReciente.dia &&
            mes === fechaMasReciente.mes
        );
    });
}


// GENERAR REPORTES
for (const [mascota, historial] of registro.historiales) {
    let costoTotal = 0;
    console.log("\n================================");
    console.log(`HISTORIAL DE ${mascota.toUpperCase()}`);
    console.log("================================");
    historial.recorrer((atencion) => {
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ` +
            `${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
        );
        costoTotal += atencion.costo;
    });
    console.log("--------------------------------");
    console.log(`Número de atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);

    // Buscar la vacunación registrada
    const vacunacion = obtenerUltimaVacunacion(historial);
    if (vacunacion !== null) {
        console.log(
            `Última vacunación: ${vacunacion.fecha} - ${vacunacion.motivo}`
        );
    } else {
        console.log("Última vacunación: sin registro");
    }
}
