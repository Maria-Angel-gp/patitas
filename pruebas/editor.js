const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { motivo: 'Atencion A' };
const B = { motivo: 'Atencion B' };
const C = { motivo: 'Atencion C' };

function mostrarEstado(paso, descripcion) {
    const historial = registro.historiales.get('Lola');
    console.log(`\n-------- PASO ${paso}: ${descripcion} --------`);

    console.log('Historial:', historial ? historial.aArreglo().map(a => a.motivo) : []);
    console.log('Deshacer:', editor.deshacerPila.elementos.slice().reverse().map(a => `${a.tipo} ${a.atencion.motivo}`));
    console.log('Rehacer:', editor.rehacerPila.elementos.slice().reverse().map(a => `${a.tipo} ${a.atencion.motivo}`));
}
// Paso 1
editor.agregar('Lola', A);
mostrarEstado(1, 'Agregar A');
// Paso 2
editor.agregar('Lola', B);
mostrarEstado(2, 'Agregar B');
// Paso 3
editor.eliminar('Lola', dato => dato === A);
mostrarEstado(3, 'Eliminar A');
// Paso 4
editor.deshacer();
mostrarEstado(4, 'Deshacer');
// Paso 5
editor.deshacer();
mostrarEstado(5, 'Deshacer');
// Paso 6
editor.rehacer();
mostrarEstado(6, 'Rehacer');
// Paso 7
editor.agregar('Lola', C);
mostrarEstado(7, 'Agregar C');
// Paso 8
const resultado = editor.rehacer();
console.log('\n¿Se pudo rehacer?', resultado);
mostrarEstado(8, 'Intentar rehacer');
