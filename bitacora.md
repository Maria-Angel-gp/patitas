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
