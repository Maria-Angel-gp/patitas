
const Recepcion = require('./Recepcion');
const recepcion = new Recepcion();
const DURACION_ATENCION = 20;

// Convertir minutos desde las 8:00 a una hora legible.
function convertirHora(minutos) {
    const hora = 8 + Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;
    return `${String(hora).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

// Llegadas expresadas en minutos desde las 8:00.
const llegadas = [
    { mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', llegada: 0 },
    { mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', llegada: 5 },
    { mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', llegada: 10 },
    { mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', llegada: 20 },
    { mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', llegada: 25 },
    { mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', llegada: 40 },
    { mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', llegada: 60 }
];

// Variables para controlar la simulación.
let reloj = 0;
let indiceLlegada = 0;
let finAtencion = null;

const resultados = [];

// Acumuladores para calcular los promedios.
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

while (indiceLlegada < llegadas.length || finAtencion !== null || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {
    // 1. Registrar todas las mascotas que ya llegaron.
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].llegada <= reloj) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    // 2. Comprobar si terminó la atención anterior.
    if (finAtencion !== null && finAtencion <= reloj) {
        finAtencion = null;
    }

    // 3. Si el consultorio está libre, llamar al siguiente.
    if (finAtencion === null) {
        const turno = recepcion.llamarSiguiente();
        if (turno !== null) {
            const espera = reloj - turno.llegada;
            resultados.push({
                mascota: turno.mascota,
                tipo: turno.tipo,
                llegada: turno.llegada,
                inicio: reloj,
                espera: espera
            });
            if (turno.tipo === 'Urgencia') {
                esperaUrgencias += espera;
                cantidadUrgencias++;
            } else {
                esperaGenerales += espera;
                cantidadGenerales++;
            }
            // La atención ocupará el consultorio durante 20 minutos.
            finAtencion = reloj + DURACION_ATENCION;
        }
    }
    // 4. Avanzar hasta el siguiente evento:
    // una llegada o el final de una atención.
    const siguienteLlegada = indiceLlegada < llegadas.length? llegadas[indiceLlegada].llegada: Infinity;
    const siguienteFin = finAtencion !== null ? finAtencion : Infinity;
    reloj = Math.min(siguienteLlegada, siguienteFin);
}

// Mostrar el reporte.
console.log('\n---------- REPORTE DE ATENCIONES ----------\n');
resultados.forEach((resultado, indice) => {
    console.log(`${indice + 1}. ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Llegada: ${convertirHora(resultado.llegada)}`);
    console.log(`Atención: ${convertirHora(resultado.inicio)}`);
    console.log(`Espera: ${resultado.espera} minutos\n`);
});

console.log('-------- PROMEDIOS DE ESPERA ----------');
console.log(`Urgencias: ${(esperaUrgencias / cantidadUrgencias).toFixed(2)} minutos`);
console.log(`Generales: ${(esperaGenerales / cantidadGenerales).toFixed(2)} minutos`);
