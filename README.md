# Motor Patitas v1.0

Sistema de gestión para una clínica veterinaria, desarrollado en JavaScript con Node.js. El proyecto integra estructuras de datos, programación orientada a objetos, búsquedas recursivas y gestión de información clínica.

## Descripción del proyecto

Motor Patitas permite organizar los servicios de una clínica veterinaria, administrar la recepción de mascotas, gestionar historiales clínicos y realizar búsquedas dentro de un catálogo jerárquico.

El objetivo es aplicar conceptos fundamentales de programación mediante la implementación de estructuras de datos y algoritmos que permitan resolver situaciones reales de una clínica veterinaria.

##  Funcionalidades principales

### 1. Estructuras de datos

Implementación de estructuras fundamentales:

- **Nodo:** elemento básico que almacena un dato y referencia al siguiente nodo.
- **Lista enlazada:** permite almacenar, recorrer, buscar, insertar y eliminar elementos.
- **Cola:** administra los turnos de atención respetando el orden de llegada.
- **Pila:** permite gestionar acciones mediante operaciones de apilar y desapilar.

### 2. Recepción de mascotas

Sistema de recepción que utiliza dos colas independientes:

- Cola de urgencias.
- Cola de consultas generales.

Las urgencias tienen prioridad sobre las consultas generales. Dentro de cada categoría se respeta el orden de llegada (FIFO).

### 3. Historiales clínicos

Permite registrar y organizar las atenciones de cada mascota mediante listas enlazadas.

Cada historial almacena información como:

- Servicio realizado.
- Fecha de atención.
- Costo del servicio.

Los registros se organizan por mascota utilizando un `Map`.

### 4. Editor de historiales

Implementa un sistema de control de acciones utilizando dos pilas:

- **Deshacer (Undo):** revierte la última acción realizada.
- **Rehacer (Redo):** recupera una acción que fue deshecha.

Cuando se realiza una nueva acción, se invalida la posibilidad de rehacer las acciones anteriores.

### 5. Catálogo de servicios

Organiza los servicios veterinarios mediante una estructura jerárquica de categorías y subcategorías.

Incluye funcionalidades recursivas para:

- Contar los servicios disponibles.
- Listar el catálogo.
- Calcular la profundidad de la estructura.
- Buscar un servicio.
- Obtener la ruta completa de un servicio.
- Calcular el precio de un paquete.
- Consultar servicios dentro de un rango de precios.

Los paquetes incluyen los servicios y subcategorías de una categoría, aplicando un descuento del 10 % sobre el total.

##  Estructura del proyecto

```text
patitas/
│
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazadas.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   │
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   │
│   └── analisisCatalogo.js
│
├── pruebas/
│   ├── todo.js
│   └── recursividad.js
│
├── demo.js
├── README.md
└── bitacora.md
```

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- Programación orientada a objetos.
- Estructuras de datos.
- Recursividad.
- Git y GitHub.

## Instalación y ejecución

### Requisitos previos

- Tener instalado [Node.js](https://nodejs.org/).
- Tener Git instalado.
- Contar con un editor de código, como Visual Studio Code.

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar a la carpeta

```bash
cd patitas
```

### 3. Ejecutar la demostración

```bash
node demo.js
```

Este archivo integra los módulos principales del sistema y presenta sus funcionalidades.

### 4. Ejecutar las pruebas

```bash
node pruebas/todo.js
```

Este comando ejecuta las pruebas generales de las estructuras y módulos implementados.

Para ejecutar las pruebas específicas de recursividad:

```bash
node pruebas/recursividad.js
```

## Pruebas del sistema

El proyecto cuenta con pruebas para verificar el funcionamiento de las estructuras y funcionalidades principales.

Las pruebas contemplan:

- Creación y conexión de nodos.
- Inserción, búsqueda y eliminación en listas enlazadas.
- Comportamiento FIFO de las colas.
- Comportamiento LIFO de las pilas.
- Registro de atenciones clínicas.
- Prioridad de urgencias en recepción.
- Operaciones de deshacer y rehacer.
- Búsquedas y cálculos recursivos del catálogo.
- Casos normales y casos límite.

### Resultado de las pruebas generales

Último resultado obtenido al ejecutar `node pruebas/todo.js`:

```text
Resultado final: 16 OK, 0 FALLA
```

## Conceptos aplicados

Durante el desarrollo se trabajaron los siguientes conceptos:

| Concepto | Aplicación |
|---|---|
| Clases y objetos | Modelado de los componentes del sistema |
| Listas enlazadas | Historiales clínicos |
| Colas | Recepción de mascotas |
| Pilas | Editor de historiales |
| Map | Organización de historiales por mascota |
| Recursividad | Análisis del catálogo |
| Modularización | Separación de estructuras y lógica del sistema |
| Pruebas | Validación de funcionalidades y casos límite |

## Desarrollo

Proyecto académico desarrollado como ejercicio de aplicación e integración de conceptos de programación y estructuras de datos.

**Versión:** 1.0  
**Proyecto:** Motor Patitas  
**Lenguaje:** JavaScript  
**Entorno de ejecución:** Node.js

## Documentación adicional

- `bitacora.md`: registro del proceso de desarrollo y los MiniRetos realizados.
- `pruebas/`: archivos utilizados para validar las funcionalidades.
- `demo.js`: demostración general del sistema.