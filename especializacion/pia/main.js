/**
 * FASE 6: Arquitectura y Punto de Entrada CLI (Node.js)
 */
import { cargarDatos } from './data.js';
import { calcularEstadisticas } from './estadisticas.js';
import { segmentarClientes } from './clasificacion.js';
import {
  obtenerClientesPremium,
  obtenerClientesRiesgo,
  obtenerGastoSuperiorMedia,
  obtenerTop5Gasto,
  obtenerInactivos
} from './filtros.js';
import { RECOMENDACIONES_COMERCIALES } from './recomendaciones.js';
import { generarInformeTexto } from './informe.js';

console.log('\n======================================================');
console.log('            PROYECTO JAVASCRIPT                       ');
console.log('   Iniciando Analizador Inteligente de Clientes V1...  ');
console.log('======================================================\n');

const clientesValidos = cargarDatos();
console.log(`✅ Carga finalizada: ${clientesValidos.length} de 50 registros validados con éxito.`);

const clientesSegmentados = segmentarClientes(clientesValidos);
const stats = calcularEstadisticas(clientesSegmentados);
const premium = obtenerClientesPremium(clientesSegmentados);
const riesgo = obtenerClientesRiesgo(clientesSegmentados);
const supMedia = obtenerGastoSuperiorMedia(clientesSegmentados, stats.gastoMedio);
const top5 = obtenerTop5Gasto(clientesSegmentados);
const inactivos = obtenerInactivos(clientesSegmentados);

const informe = generarInformeTexto(
  clientesSegmentados,
  stats,
  premium,
  riesgo,
  supMedia,
  top5,
  inactivos,
  RECOMENDACIONES_COMERCIALES
);

console.log(informe);
