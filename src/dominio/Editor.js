
const Pila = require('../estructuras/Pila');
class Editor {
    constructor(registro) {
        this.registro = registro;
        this.deshacerPila = new Pila();
        this.rehacerPila = new Pila();
    }
    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        const accion = {
            tipo: 'agregar',
            mascota: mascota,
            atencion: atencion
        };
        this.deshacerPila.apilar(accion);
        // Una acción nueva elimina la posibilidad de rehacer.
        this.rehacerPila = new Pila();
        return true;
    }
    eliminar(mascota, condicion) {
        const resultado = this.registro.eliminarAtencion(mascota, condicion);
        if (resultado === null) {
            return false;
        }
        const accion = {
            tipo: 'eliminar',
            mascota: mascota,
            atencion: resultado.dato,
            indice: resultado.indice
        };
        this.deshacerPila.apilar(accion);
        this.rehacerPila = new Pila();
        return true;
    }
    deshacer() {
        if (this.deshacerPila.estaVacia()) {
            return false;
        }
        const accion = this.deshacerPila.desapilar();
        this.revertirAccion(accion);
        this.rehacerPila.apilar(accion);
        return true;
    }
    rehacer() {
        if (this.rehacerPila.estaVacia()) {
            return false;
        }
        const accion = this.rehacerPila.desapilar();
        this.aplicarAccion(accion);
        this.deshacerPila.apilar(accion);
        return true;
    }
    revertirAccion(accion) {
        if (accion.tipo === 'agregar') {
            this.registro.eliminarAtencion(
                accion.mascota,
                dato => dato === accion.atencion
            );
        } else if (accion.tipo === 'eliminar') {
            const historial = this.registro.historiales.get(
                accion.mascota
            );
            historial.insertarEn(
                accion.indice,
                accion.atencion
            );
        }
    }

    aplicarAccion(accion) {
        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        } else if (accion.tipo === 'eliminar') {
            const resultado = this.registro.eliminarAtencion(
                accion.mascota,
                dato => dato === accion.atencion
            );
            if (resultado !== null) {
                accion.indice = resultado.indice;
            }
        }
    }
}

module.exports = Editor;
