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

Se tomará las 8:00 a.m como el minuto 0. Cada atención dura 20 minutos.

La regla es:
1. Si el consultorio está ocupado, la mascota espera.
2. Cuando queda libre, se revisa primero la cola de urgencias.
3. Si no hay urgencias esperando, se atiende la primera consulta general.
4. Si ambas colas están vacías, el consultorio espera la siguiente llegada.

- Orden de atención

Orden	Mascota	Tipo	Llegada	Inicio de atención	Espera
1	Toby	General	8:00	8:00	0 min
2	Luna	Urgencia	8:10	8:20	10 min
3	Kira	Urgencia	8:25	8:40	15 min
4	Rocky	Urgencia	9:00	9:00	0 min
5	Max	General	8:05	9:20	75 min
6	Simón	General	8:20	9:40	80 min
7	Nala	General	8:40	10:00	80 min

- Resultado

- Orden: Toby → Luna → Kira → Rocky → Max → Simón → Nala.
- Espera promedio de urgencias: 8,33 minutos.
- Espera promedio de generales: 58,75 minutos.
- Última atención: Nala, finaliza a las 10:20 a. m.

- Comprobación

Criterio      |	Cálculo manual       |	Programa
Orden de atención    |Toby, Luna, Kira, Rocky, Max, Simón, Nala |	Coincide
Promedio urgencias |	8,33 min |	8,33 min |
Promedio generales |	58,75 min |	58,75 min |
Ninguna atención antes de la llegada |	Cumple	| Cumple
Prioridad de urgencias |	Cumple	| Cumple
Orden FIFO por tipo |	Cumple |	Cumple

No se encontraron diferencias entre el cálculo manual y la simulación 

## Complejidad de la solución

Operación     |	Complejidad
Registrar una llegada       |	O(1)
Consultar la siguiente atención|	O(1)
Encolar una urgencia|	O(1)
Encolar una consulta general|	O(1)
Desencolar un turno|	O(1)
Recorrer todas las llegadas|	O(n)

## Resultado

La simulación permitió comprobar el funcionamiento de dos colas independientes: una para urgencias y otra para consultas generales. Cuando el consultorio queda disponible, el sistema verifica primero si existen urgencias pendientes. Si no hay urgencias, atiende la siguiente consulta general.

El resultado obtenido coincide con el cálculo manual. Se comprobó que las urgencias tienen prioridad sin interrumpir las atenciones que ya comenzaron y que se conserva el orden de llegada dentro de cada categoría.

El tiempo promedio de espera fue de 8.33 minutos para urgencias y 58.75 minutos para consultas generales.

## Conclusión:  
 La implementación cumple con las reglas de prioridad y permite gestionar las atenciones mediante dos colas FIFO.

-------

### MiniReto: Sistema de deshacer y rehacer

**Objetivo:** Implementar un mecanismo de deshacer y rehacer acciones sobre los historiales clínicos utilizando dos pilas y el principio LIFO.

**Implementación:**

he desido implementar la pila mediante un arreglo porque JavaScript Proporciona operaciones que permiten agregar y retirar elementos desde el final sin recorrer toda la estructura. Esto facilita implementar el comportamiento LIFO y mantener las operaciones en tiempo constante amortizado.

Se creó la clase `Editor.js`, que utiliza dos pilas:

- **Pila de deshacer:** almacena las acciones realizadas.
- **Pila de rehacer:** almacena las acciones que fueron deshechas y pueden volver a ejecutarse.

Cada acción guarda información sobre su tipo, la mascota involucrada y la atención correspondiente. Para las eliminaciones también se almacena el índice original, permitiendo recuperar la atención en su posición correcta.

**Resultados de las pruebas:**

Se ejecutaron los ocho pasos solicitados:

1. Agregar A: el historial contiene A.
2. Agregar B: el historial contiene A y B.
3. Eliminar A: el historial contiene B.
4. Deshacer: se recupera A y el historial queda A, B.
5. Deshacer: se revierte la acción de agregar B y queda A.
6. Rehacer: se vuelve a agregar B.
7. Agregar C: el historial queda A, B, C y se vacía la pila de rehacer.
8. Rehacer: no se realiza ninguna acción porque la pila de rehacer está vacía.

**Conclusión:**

Las pruebas demostraron que el sistema puede revertir y volver a ejecutar acciones correctamente. También se comprobó que una nueva acción elimina la posibilidad de rehacer operaciones anteriores, cumpliendo el comportamiento esperado de un editor.

La implementación reutiliza las estructuras `RegistroClinico` y `ListaEnlazada`, manteniendo separadas las responsabilidades de almacenamiento y control de acciones.

- Complejidad 

Operación	Complejidad
apilar()	O(1) amortizado
desapilar()	O(1)
verTope()	O(1)
estaVacia()	O(1)
tamanio()	O(1)
agregar()	O(1) amortizado, sin contar el almacenamiento del historial
eliminar()	O(n)
deshacer()	Depende de la acción; puede ser O(n)
rehacer()	Depende de la acción; puede ser O(n)

------

Estructura|	Principio |	Uso en Patitas|	Operaciones principales
Cola|	FIFO|	Turnos de atención|	Encolar O(1), desencolar O(1)
Pila|	LIFO|	Deshacer y rehacer|	Apilar O(1) amortizado, desapilar O(1)
Lista enlazada|	Secuencial|	Historiales clínicos|	Agregar al inicio O(1), al final O(1), buscar O(n)
Map|	Clave-valor|	Relacionar mascotas con historiales|	Obtener y buscar por clave O(1) promedio

### Integración final del motor Patitas - v0.2

**Objetivo:** Integrar las estructuras de datos desarrolladas en los MiniRetos anteriores para simular el funcionamiento de una recepción veterinaria.

**Desarrollo:**

Se integraron las clases `Cola`, `Pila`, `ListaEnlazada`, `RegistroClinico`, `Recepcion` y `Editor`.

La simulación procesa las llegadas de siete mascotas, aplica la prioridad de urgencias y registra cada atención en el historial clínico correspondiente cuando finaliza.

También se simuló un error de recepción: la atención de Max fue registrada inicialmente en el historial de Toby. Posteriormente, se utilizó el método `deshacer()` del editor para revertir el registro incorrecto y guardar la atención en el historial correcto.

**Resultados:**

- Se procesaron las siete atenciones.
- Se respetó la prioridad de urgencias y el orden de llegada.
- El tiempo promedio de espera de urgencias fue de 8.33 minutos.
- El tiempo promedio de espera de consultas generales fue de 58.75 minutos.
- Las siete atenciones quedaron registradas en los historiales correctos.
- La prueba de sala vacía se ejecutó sin producir errores.

**Conclusión:**

La integración permitió comprobar el funcionamiento conjunto de las estructuras de datos. Las colas administran los turnos, las pilas permiten corregir acciones y las listas enlazadas almacenan los historiales clínicos de las mascotas.

La simulación cumplió con los requisitos establecidos para la versión v0.2 del motor Patitas.
-----------

Función 1: contarServicios(categoria)
- Caso base: si la categoría no tiene subcategorías, no hay más categorías que recorrer. Se devuelve la cantidad de servicios de la categoría actual.
- Reducción: recorrer cada subcategoría y llamar nuevamente a contarServicios().
- Combinación: sumar los servicios de la categoría actual con los resultados obtenidos de sus subcategorías.

Función 2: listarCatalogo(categoria, nivel)
- Caso base: cuando una categoría no tiene subcategorías, termina el recorrido.
- Reducción: llamar nuevamente a listarCatalogo() por cada subcategoría, aumentando el nivel.
- Combinación: imprimir la categoría y sus servicios con una sangría que represente su profundidad.

Función 3: profundidad(categoria)
- Caso base: si la categoría no tiene subcategorías, su profundidad es 1.
- Reducción: llamar nuevamente a profundidad() para calcular la profundidad de cada subcategoría.
- Combinación: encontrar la mayor profundidad entre las subcategorías y sumarle 1 por la categoría actual.

----------------
### Error común: aplicar el descuento en cada llamada recursiva

Al implementar el cálculo del precio de los paquetes, es importante no aplicar el descuento dentro de la función recursiva auxiliar.

Por ejemplo, en la categoría Cirugías tenemos Esterilización, con servicios por $630.000, y Limpieza dental, con servicios por $150.000.

Si cada subcategoría aplica el 10 % de descuento, sus resultados serían $567.000 y $135.000. Al sumarlos obtenemos $702.000, pero si la categoría Cirugías vuelve a aplicar el descuento, el resultado termina siendo $631.800.

Esto es incorrecto porque el descuento se está aplicando varias veces.

Para evitarlo, separamos el proceso en dos funciones: `sumarPrecios()`, que recorre todas las categorías y suma los servicios sin descuentos, y `precioPaquete()`, que recibe el total y aplica el 10 % una sola vez.

De esta manera, el precio correcto del paquete de Cirugías es **$702.000**.

---------------

Operación |	Versión iterativa: tiempo / memoria |	Versión recursiva: tiempo / memoria
Tamaño|	O(1) / O(1), usando obtenerTamanio() |	O(n) / O(n)
Costo total |	O(n) / O(1) |	O(n) / O(n)
Buscar |	O(n) / O(1) |	O(n) / O(n) en el peor caso
Imprimir al revés	 | O(n) / O(n), usando arreglo o pila auxiliar |	O(n) / O(n), usando la pila de llamadas