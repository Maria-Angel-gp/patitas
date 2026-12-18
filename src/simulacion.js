
const Recepcion = require('./Recepcion');
const RegistroClinico = require('./RegistroClinico');
const Editor = require('./Editor');

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const DURACION_ATENCION = 20;

// Convertir minutos desde las 8:00 a una hora legible.
function convertirHora(minutos) {
    const hora = 8 + Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;
    return `${String(hora).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

const llegadas = [
    { mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', llegada: 0 },
    { mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', llegada: 5 },
    { mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', llegada: 10 },
    { mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', llegada: 20 },
    { mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', llegada: 25 },
    { mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', llegada: 40 },
    { mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', llegada: 60 }
];

let reloj = 0;
let indiceLlegada = 0;
let finAtencion = null;
let turnoActual = null;

const resultados = [];

let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

let errorSimulado = false;

while (indiceLlegada < llegadas.length || finAtencion !== null || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].llegada <= reloj) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }
    if (finAtencion !== null && finAtencion <= reloj) {
        const atencion = {
            motivo: turnoActual.motivo,
            tipo: turnoActual.tipo,
            llegada: convertirHora(turnoActual.llegada),
            inicio: convertirHora(reloj - DURACION_ATENCION),
            duracion: DURACION_ATENCION
        };
        console.log(`\nAtención terminada: ${turnoActual.mascota}`);
        // La atención de Max se registra equivocadamente en Toby.
        if (turnoActual.mascota === 'Max' && !errorSimulado) {
            console.log('\n¡ERROR! Se registró la atención de Max en el historial de Toby.');
            editor.agregar('Toby', atencion);
            console.log('Corrigiendo el error con deshacer...');
            editor.deshacer();
            console.log('Registrando la atención en el historial correcto de Max.');
            editor.agregar('Max', atencion);
            errorSimulado = true;
        } else {
            //Registrar normalmente la atención.
            editor.agregar(turnoActual.mascota, atencion);
        }
        finAtencion = null;
        turnoActual = null;
    }
    //Si el consultorio está libre, llamar al siguiente.
    if (finAtencion === null) {
        const turno = recepcion.llamarSiguiente();
        if (turno !== null) {
            const espera = reloj - turno.llegada;
            resultados.push({
                mascota: turno.mascota,
                tipo: turno.tipo,
                llegada: turno.llegada,
                inicio: reloj,
                fin: reloj + DURACION_ATENCION,
                espera: espera
            });
            if (turno.tipo === 'Urgencia') {
                esperaUrgencias += espera;
                cantidadUrgencias++;
            } else {
                esperaGenerales += espera;
                cantidadGenerales++;
            }
            turnoActual = turno;
            // La atención ocupará el consultorio durante 20 minutos.
            finAtencion = reloj + DURACION_ATENCION;
        }
    }
    //Avanzar hasta el siguiente evento.
    const siguienteLlegada = indiceLlegada < llegadas.length ? llegadas[indiceLlegada].llegada : Infinity;
    const siguienteFin = finAtencion !== null ? finAtencion : Infinity;
    reloj = Math.min(siguienteLlegada, siguienteFin);
}

//Mostrar el reporte de atenciones.
console.log('\n--------- REPORTE DE ATENCIONES ---------\n');

resultados.forEach((resultado, indice) => {
    console.log(`${indice + 1}. ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Llegada: ${convertirHora(resultado.llegada)}`);
    console.log(`Atención: ${convertirHora(resultado.inicio)}`);
    console.log(`Finalización: ${convertirHora(resultado.fin)}`);
    console.log(`Espera: ${resultado.espera} minutos\n`);
});

//Mostrar los promedios de espera.
console.log('--------- PROMEDIOS DE ESPERA --------');
console.log(`Urgencias: ${cantidadUrgencias > 0 ? (esperaUrgencias / cantidadUrgencias).toFixed(2) : 0} minutos`);
console.log(`Generales: ${cantidadGenerales > 0 ? (esperaGenerales / cantidadGenerales).toFixed(2) : 0} minutos`
);

//Mostrar los historiales clínicos.
console.log('\n========== HISTORIALES CLÍNICOS ==========');
for (const [mascota, historial] of registro.historiales) {
    console.log(`\nMascota: ${mascota}`);
    historial.recorrer((atencion) => {
        console.log(`Motivo: ${atencion.motivo}`);
        console.log(`Tipo: ${atencion.tipo}`);
        console.log(`Llegada: ${atencion.llegada}`);
        console.log(`Atención: ${atencion.inicio}`);
        console.log(`Duración: ${atencion.duracion} minutos`);
    });
}

//Validar qué sucede cuando la sala está vacía.
console.log('\n-------- PRUEBA DE SALA VACÍA ---------');
const siguiente = recepcion.llamarSiguiente();
if (siguiente === null) {
    console.log('Validación superada: no hay turnos pendientes.');
}
