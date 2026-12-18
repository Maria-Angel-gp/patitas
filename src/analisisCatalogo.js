function contarServicios(categoria) {
    // Contar los servicios de la categoría actual
    let total = categoria.servicios.length;
    // Recorrer las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }
    return total;
}


function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);
    // Mostrar los servicios de esta categoría
    for (const servicio of categoria.servicios) {
        console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio}`);
    }
    // Recorrer las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}


function profundidad(categoria) {
    // Caso base: no tiene subcategorías
    if (categoria.subcategorias.length === 0) {
        return 1;
    }
    let mayorProfundidad = 0;
    // Buscar la subcategoría más profunda
    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);
        if (profundidadActual > mayorProfundidad) {
            mayorProfundidad = profundidadActual;
        }
    }
    return mayorProfundidad + 1;
}

module.exports = {contarServicios,listarCatalogo,profundidad};