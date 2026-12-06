import { cargarClientes, validarDataset } from './data.js';
import { generarInformeConsola } from './informe.js';

console.log('\n======================================================');
console.log('            PROYECTO JAVASCRIPT                       ');
console.log('   Iniciando Analizador Inteligente de Clientes V1...  ');
console.log('======================================================\n');

try {
  const dataset = cargarClientes();
  if (!validarDataset(dataset)) {
    console.error('❌ Error de validación: El dataset contiene registros no válidos o incompletos.');
    process.exit(1);
  }
  console.log(`✅ Carga finalizada: ${dataset.length} de ${dataset.length} registros validados con éxito.`);
  generarInformeConsola(dataset);
} catch (error) {
  console.error('❌ Error durante la ejecución:', error.message);
}
