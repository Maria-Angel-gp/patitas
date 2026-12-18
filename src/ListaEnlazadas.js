const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor(){
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }
    agregarAlFinal(dato){
        const nuevoNodo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;            
        }else{
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamanio ++;
    }
    agregarAlInicio(dato){
        const nuevoNodo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        }else{
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }
        this.tamanio++;
    }

    recorrer(callback){
        let actual = this.cabeza;
        while (actual !==null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo(){
        const resultado = [];
        let actual = this.cabeza;
        while (actual!== null) {
            resultado.push(actual.dato);
            actual = actual.siguiente;
        }
        return resultado;
    }
    estaVacia(){
        return this.tamanio === 0;
    }
    obtenerTamanio(){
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
}

module.exports = ListaEnlazada;