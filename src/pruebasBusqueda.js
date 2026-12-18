
const catalogo = require('./catalogo');
const {buscarServicio,rutaDeServicio,precioPaquete,serviciosEnRango} = require('./analisisCatalogo');

console.log("---- BUSCAR SERVICIOS ----");

console.log("Servicio Rabia:");
console.log(buscarServicio(catalogo, "Rabia"));

console.log("\nServicio Gata:");
console.log(buscarServicio(catalogo, "Gata"));

console.log("\nServicio inexistente:");
console.log(buscarServicio(catalogo, "Peluquería"));

console.log("\n---- RUTAS ----");

console.log("Ruta de Rabia:");
console.log(rutaDeServicio(catalogo, "Rabia"));

console.log("\nRuta de Gata:");
console.log(rutaDeServicio(catalogo, "Gata"));

console.log("\nRuta inexistente:");
console.log(rutaDeServicio(catalogo, "Peluquería"));

console.log("\n---- PRECIO DEL PAQUETE ----");

const cirugias = catalogo.subcategorias.find(categoria => categoria.nombre === "Cirugías");

console.log("Precio del paquete de Cirugías:");
console.log(precioPaquete(cirugias));


console.log("\n---- SERVICIOS EN RANGO ----");

const encontrados = serviciosEnRango(catalogo, 80000, 150000);

for (const servicio of encontrados) {
    console.log(`${servicio.nombre}: $${servicio.precio}`);
}

console.log("Total encontrados:", encontrados.length);
