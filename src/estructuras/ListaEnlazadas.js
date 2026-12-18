const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamanio++;
    }
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }
        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];
        let actual = this.cabeza;
        while (actual !== null) {
            resultado.push(actual.dato);
            actual = actual.siguiente;
        }
        return resultado;
    }
    estaVacia() {
        return this.tamanio === 0;
    }
    obtenerTamanio() {
        return this.tamanio;
    }
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);
                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;
                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (actual === this.cabeza) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }
                if (actual === this.cola) {
                    this.cola = anterior;
                }
                this.tamanio--;
                if (this.tamanio === 0) {
                    this.cabeza = null;
                    this.cola = null;
                }
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    eliminarConIndice(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoEliminado = actual.dato;
                if (actual === this.cabeza) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }
                if (actual === this.cola) {
                    this.cola = anterior;
                }
                this.tamanio--;
                if (this.tamanio === 0) {
                    this.cabeza = null;
                    this.cola = null;
                }
                return {
                    dato: datoEliminado,
                    indice: indice
                };
            }
            anterior = actual;
            actual = actual.siguiente;
            indice++;
        }
        return null;
    }
    insertarEn(indice, dato) {
        if (indice < 0 || indice > this.tamanio) {
            return false;
        }
        const nuevoNodo = new Nodo(dato);
        if (indice === 0) {
            this.agregarAlInicio(dato);
            return true;
        }
        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }
        let actual = this.cabeza;
        for (let i = 0; i < indice - 1; i++) {
            actual = actual.siguiente;
        }
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;
        this.tamanio++;
        return true;
    }
    tamanioRecursivo() {
        function contarNodos(nodo) {
            if (nodo === null) {
                return 0;
            }
            return 1 + contarNodos(nodo.siguiente);
        }
        return contarNodos(this.cabeza);
    }
    costoTotalRecursivo() {
        function sumarCostos(nodo) {
            if (nodo === null) {
                return 0;
            }
            const costo = nodo.dato.costo ?? nodo.dato.precio ?? 0;
            return costo + sumarCostos(nodo.siguiente);
        }
        return sumarCostos(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscarNodo(nodo) {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }
            return buscarNodo(nodo.siguiente);
        }
        return buscarNodo(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }
            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        }
        imprimir(this.cabeza);
    }


}

module.exports = ListaEnlazada;