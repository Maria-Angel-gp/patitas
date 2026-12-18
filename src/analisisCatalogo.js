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

function buscarServicio(categoria, nombre) {
    // Buscar en los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }
    // Si no lo encuentra, buscar en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);
        if (resultado !== null) {
            return resultado;
        }
    }
    return null;
}


function rutaDeServicio(categoria, nombre) {
    // Revisar si el servicio está en la categoría actual
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }
    // Buscar en las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        const resultado = rutaDeServicio(subcategoria, nombre);
        if (resultado !== null) {
            return [categoria.nombre, ...resultado];
        }
    }
    return null;
}

function sumarPrecios(categoria) {
    let total = 0;
    // Sumar los servicios de la categoría actual
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    // Sumar los precios de las subcategorías
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);
    // Aplicar el 10 % de descuento una sola vez
    return total * 0.90;
}


function serviciosEnRango(categoria, min, max) {
    const encontrados = [];
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        const resultado = serviciosEnRango(subcategoria, min, max);
        // Agregar los resultados encontrados
        encontrados.push(...resultado);
    }
    return encontrados;
}



module.exports = {contarServicios,listarCatalogo,profundidad, buscarServicio,rutaDeServicio,precioPaquete, serviciosEnRango};