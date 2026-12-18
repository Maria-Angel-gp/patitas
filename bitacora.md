¿Qué es un nodo?

Un nodo es un punto de unión, intersección o conexión dentro de una red, sistema o estructura

¿Qué función cumplen dato y siguiente?

Un dato es la información que queremos guardar dentro del nodo y el siguien cumple la función de apuntar a un nodo o a null.

Diagrama de la lista enlazada.

v
┌──────────────┐
│ Vacunación   │
│ siguiente    │
└──────┬───────┘
       |
       v
┌──────────────┐
│ Control peso │
│ siguiente    │
└──────┬───────┘
       |
       v
┌──────────────┐
│ Limpieza     │
│ dental       │
│ siguiente    │
└──────┬───────┘
       |
       v
      null

¿Qué es la cabeza?

La cabeza nos ayuda a encontrar el primer nodo y apartir de él se recorre toda la estructura.

¿Cómo funciona el recorrido con while?

Utilizamos una variable de inicialización que viene tomando el valor de la cabeza de la lista e inicializamos el while y mientras sea diferente de null el while recorrera cada nodo y en cada vuelta la variable deja de ser el primero y pasa al segundo y así sucesivamente para avanzar.

¿Qué ocurrió cuando eliminaste el enlace?

ANTES DE PERDER EL ENLACE

cabeza
  |
  v
[Nodo 1] ---> [Nodo 2] ---> [Nodo 3] ---> null


DESPUÉS DE PERDER EL ENLACE

cabeza
  |
  v
[Nodo 1] ---> null

[Nodo 2] ---> [Nodo 3] ---> null

al eliminar hace que el ciclo acabe en una recorrida ya que el primer nodo no tiene aquien apuntar y su propiedad de siguiente es null y al validar en la segunda vuelta se sale ya que es null.
-----------------------------
## Segunda etapa: Lista enlazada

### 2. Referencias de la lista

- cabeza: referencia al primer nodo.
- cola: referencia al último nodo.
- tamanio: cantidad de nodos almacenados.

### 3. Diagramas de inserción

#### Agregar al final - Lista vacía

Antes:

cabeza = null
cola = null
tamanio = 0

Después:

cabeza
  |
  |
[Nodo 1] -> null
  |
  |
 cola

tamanio = 1

#### Agregar al final - Un nodo

Antes:

cabeza -> [Nodo 1] -> null
            |
            |
           cola

Después:

cabeza -> [Nodo 1] -> [Nodo 2] -> null
                         |
                         |
                        cola

tamanio = 2

#### Agregar al final - Varios nodos

Antes:

cabeza -> [Nodo 1] -> [Nodo 2] -> [Nodo 3] -> null
                                         |
                                         |
                                        cola

Después:

cabeza -> [Nodo 1] -> [Nodo 2] -> [Nodo 3] -> [Nodo 4] -> null
                                                    |
                                                    |
                                                   cola

tamanio = 4

#### Agregar al inicio - Lista vacía

cabeza -> [Nodo 1] -> null
             |
             |
            cola

tamanio = 1

#### Agregar al inicio - Un nodo

Antes:

cabeza -> [Nodo 1] -> null
             |
             |
            cola

Después:

cabeza -> [Nodo nuevo] -> [Nodo 1] -> null
                                      |
                                      |
                                     cola

tamanio = 2

#### Agregar al inicio - Varios nodos

Antes:

cabeza -> [Nodo 1] -> [Nodo 2] -> [Nodo 3] -> null
                                         |
                                         |
                                        cola

Después:

cabeza -> [Nodo nuevo] -> [Nodo 1] -> [Nodo 2] -> [Nodo 3] -> null
                                                       |
                                                       |
                                                      cola

tamanio = 4

### 4. Complejidad de los métodos

| Método | Complejidad |
|---|---|
| agregarAlFinal() | O(1) |
| agregarAlInicio() | O(1) |
| recorrer() | O(n) |
| aArreglo() | O(n) |
| estaVacia() | O(1) |
| obtenerTamanio() | O(1) |

### 5. Análisis

Las operaciones agregarAlFinal y agregarAlInicio
tienen complejidad O(1) porque utilizan las referencias
cabeza y cola para conectar los nodos directamente,
sin recorrer la lista.

Los métodos recorrer y aArreglo tienen complejidad O(n)
porque necesitan visitar todos los nodos.

Los métodos estaVacia y obtenerTamanio tienen
complejidad O(1) porque consultan directamente
la propiedad tamanio.

### 6. Aprendizajes

- Comprendí la diferencia entre cabeza y cola.
- Aprendí a insertar nodos al inicio y al final.
- Comprendí cómo funcionan las referencias entre objetos.
- Aprendí a utilizar callbacks para recorrer una lista.
- Identifiqué la complejidad temporal de cada operación.

Operación        | Complejidad    |Explicación
buscar()         |   O(n)         |Puede recorrer todos los nodos
insertarDespues()  | o(n)     |Primero debe encontrar el nodo donde insertar
eliminar()    | O(n)        | Debe encontrar el nodo y conocer el anterior

¿Por qué eliminar la cola requiere recorrer la lista?

Porque cada nodo solamente tiene una referencia al siguiente. No existe una referencia al nodo anterior. Por lo tanto, debemos recorrer desde la cabeza para encontrar el nodo que está antes de la cola y convertirlo en la nueva cola.

- Comparación
Operación	       Lista enlazada	Arreglo
Agregar al final            O(1)	       O(1) amortizado
Agregar al inicio	       O(1)	       O(n)
Acceder a la atención número k	O(n)	O(1)
Buscar un dato	       O(n)	       O(n)
Eliminar el primer elemento	O(1)	       O(n)

- Tiempos de rendimiento 

========== COMPARACIÓN DE RENDIMIENTO ==========
Cola enlazada - Encolar: 4.16ms
Cola enlazada - Desencolar: 1.681ms
Arreglo - Encolar con push: 5.208ms
Arreglo - Desencolar con shift: 566.158ms

- Complejidad de las operaciones

Operación	  |     Cola enlazada	|       Arreglo
Encolar / agregar al final |O(1)	     | O(1) amortizado con push()
Desencolar / eliminar al inicio |	O(1) |	O(n) con shift()
Consultar el frente |	O(1)	| O(1) con arreglo[0]
Comprobar si está vacía |	O(1)	| O(1) con length
Consultar tamaño	| O(1)  |	O(1) con length


MINIRETO: IMPLEMENTACIÓN DE COLA FIFO

1. Encolar tres mascotas:

frente                         final
  |                              |
  v                              v
[Lola] ------> [Toby] ------> [Mía] ------> null

2. Desencolar una vez:

frente             final
  |                  |
  v                  v
[Toby] ----------> [Mía] ------> null

Elemento atendido: Lola

3. Estado de la cola:

- Frente: Toby
- Final: Mía
- Tamaño: 2
- Principio: FIFO

- Conclusión 
La cola enlazada permite encolar y desencolar elementos en tiempo constante O(1), porque utiliza referencias al frente y al final para modificar las conexiones entre nodos. En cambio, el arreglo utiliza shift() para retirar el primer elemento, operación que requiere desplazar los elementos restantes y tiene una complejidad O(n). Por esta razón, la cola enlazada resulta más eficiente cuando se realizan muchas operaciones de atención.

