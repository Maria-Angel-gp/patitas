# Patitas Motor 

## Descripción

Patitas Motor es un proyecto académico desarrollado en JavaScript
con Node.js para gestionar historiales clínicos de mascotas
utilizando estructuras de datos.

El proyecto permite registrar, consultar, insertar y eliminar
atenciones veterinarias mediante listas enlazadas.

## Estructuras implementadas

- **Nodo:** almacena un dato y la referencia al siguiente nodo.
- **ListaEnlazada:** administra los nodos mediante cabeza, cola y tamaño.
- **RegistroClinico:** organiza los historiales de las mascotas
  utilizando un Map.
- **Reporte:** recorre los historiales, calcula costos y consulta
  las vacunaciones registradas.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
├── bitacora.md
└── README.md
```

## Requisitos

- Node.js instalado.
- Git (opcional, para control de versiones).

## Cómo ejecutar

1. Clonar el repositorio.
2. Abrir la carpeta del proyecto en VS Code.
3. Abrir la terminal.
4. Ejecutar el reporte:

```bash
node src/reporte.js
```

## Funcionalidades

- Registrar atenciones veterinarias.
- Administrar historiales independientes por mascota.
- Buscar atenciones mediante condiciones.
- Insertar y eliminar nodos.
- Generar reportes de atenciones y costos.
- Consultar vacunaciones registradas.

## Versión v0.2 - Integración del motor Patitas

### Funcionalidades

- Gestión de turnos mediante dos colas: urgencias y consultas generales.
- Priorización de urgencias respetando el orden de llegada.
- Simulación de atenciones con duración de 20 minutos.
- Cálculo de tiempos individuales y promedios de espera.
- Registro automático de las atenciones en los historiales clínicos.
- Implementación de un editor con funciones de deshacer y rehacer.
- Corrección de registros equivocados mediante una pila de acciones.
- Validación de sala vacía para evitar errores cuando no existen turnos pendientes.

### Ejecución

Desde la raíz del proyecto, ejecutar:

```bash
node src/simulacion.js
```

### Estructuras de datos utilizadas

- Colas FIFO: administración de turnos.
- Pilas LIFO: deshacer y rehacer.
- Listas enlazadas: almacenamiento de historiales clínicos.
- Map: asociación de mascotas con sus historiales.

### Resultado

La versión v0.2 integra las estructuras de datos desarrolladas en los MiniRetos anteriores y permite simular una mañana completa de atención veterinaria.
