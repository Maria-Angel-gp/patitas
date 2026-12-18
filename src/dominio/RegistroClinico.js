const ListaEnlazada = require('../estructuras/ListaEnlazadas');

class RegistroClinico {

    constructor() {
        this.historiales = new Map();
    }
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        const historial = this.historiales.get(mascota);
        historial.agregarAlFinal(atencion);
    }
    eliminarAtencion(mascota, condicion) {
        if (!this.historiales.has(mascota)) {
            return null;
        }
        const historial = this.historiales.get(mascota);
        return historial.eliminarConIndice(condicion);
    }
}

module.exports = RegistroClinico;
