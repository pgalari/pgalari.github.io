import { cargarClientes } from './data.js';
import { generarInforme } from './informe.js';

console.log(`
======================================================
            PROYECTO JAVASCRIPT                       
   Iniciando Analizador Inteligente de Clientes V1...  
======================================================
`);

const clientes = cargarClientes();
console.log(`✅ Carga finalizada: ${clientes.length} de 50 registros validados con éxito.`);

const informe = generarInforme(clientes);
console.log(informe);
