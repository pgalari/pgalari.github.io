// src/main.js - FASE 6: Punto de Entrada Principal para Node.js

import { cargarClientes } from './data.js';
import { generarInformeConsole } from './informe.js';

async function main() {
  console.log('\n======================================================');
  console.log('            PROYECTO JAVASCRIPT                       ');
  console.log('   Iniciando Analizador Inteligente de Clientes V1...  ');
  console.log('======================================================\n');

  const clientes = await cargarClientes();
  console.log(`✅ Carga finalizada: ${clientes.length} de ${clientes.length} registros validados con éxito.`);
  
  generarInformeConsole(clientes);
}

main().catch(err => {
  console.error('❌ Error en ejecución:', err);
});
