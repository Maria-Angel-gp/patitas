const ListaEnlazada = require('./ListaEnlazadas');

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
}

module.exports = RegistroClinico;
