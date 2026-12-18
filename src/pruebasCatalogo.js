const catalogo = require('./catalogo');
const {contarServicios,listarCatalogo,profundidad} = require('./analisisCatalogo');

console.log("---- CATÁLOGO DE SERVICIOS ----");
listarCatalogo(catalogo, 0);
console.log("\n----- RESULTADOS ----");
console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));
