import { calcularEstadisticas } from './estadisticas.js';
import { clasificarTodos, SEGMENTOS } from './clasificacion.js';
import {
  obtenerPorSegmento,
  obtenerGastoSuperiorMedia,
  obtenerTop5PorGasto,
  obtenerInactivos
} from './filtros.js';
import { RECOMENDACIONES } from './recomendaciones.js';

export function generarInformeConsola(clientes) {
  const stats = calcularEstadisticas(clientes);
  const clasificados = clasificarTodos(clientes);
  
  const premiums = obtenerPorSegmento(clientes, SEGMENTOS.PREMIUM);
  const activos = obtenerPorSegmento(clientes, SEGMENTOS.ACTIVO);
  const ocasionales = obtenerPorSegmento(clientes, SEGMENTOS.OCASIONAL);
  const riesgo = obtenerPorSegmento(clientes, SEGMENTOS.RIESGO);
  const superanMedia = obtenerGastoSuperiorMedia(clientes);
  const top5 = obtenerTop5PorGasto(clientes);
  const inactivos = obtenerInactivos(clientes);

  console.log('\n===========================================================================');
  console.log('        PROYECTO JAVASCRIPT - ANALIZADOR INTELIGENTE DE CLIENTES V1       ');
  console.log('                        INFORME DE AUDITORÍA Y SEGMENTACIÓN               ');
  console.log('===========================================================================');
  console.log(`Fecha de generación: ${new Date().toLocaleString('es-ES')}`);
  console.log('\n---------------------------------------------------------------------------');
  console.log(' 1. RESUMEN DE ESTADÍSTICAS GLOBALES');
  console.log('---------------------------------------------------------------------------');
  console.log(` • Total de Clientes Analizados : ${stats.totalClientes}`);
  console.log(` • Gasto Total Acumulado        : ${stats.gastoTotal.toLocaleString('es-ES')} €`);
  console.log(` • Gasto Medio por Cliente      : ${stats.gastoMedio.toLocaleString('es-ES')} €`);
  console.log(` • Gasto Máximo Registrado      : ${stats.gastoMaximo.toLocaleString('es-ES')} € (${stats.clienteMaxGasto.nombre})`);
  console.log(` • Gasto Mínimo Registrado      : ${stats.gastoMinimo.toLocaleString('es-ES')} € (${stats.clienteMinGasto.nombre})`);
  console.log(` • Compras Totales / Medias     : ${stats.comprasTotales} compras (${stats.comprasMedias} de media)`);
  console.log(` • Edad Media de Clientes       : ${stats.edadMedia} años`);
  console.log(` • Inactividad Media            : ${stats.diasSinComprarMedio} días`);

  console.log('\n---------------------------------------------------------------------------');
  console.log(' 2. CLASIFICACIÓN Y SEGMENTACIÓN DEL DATASET');
  console.log('---------------------------------------------------------------------------');
  console.log(` • Segmento [PREMIUM  ] : ${premiums.length} clientes (${((premiums.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [ACTIVO   ] : ${activos.length} clientes (${((activos.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [OCASIONAL] : ${ocasionales.length} clientes (${((ocasionales.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [RIESGO   ] : ${riesgo.length} clientes (${((riesgo.length/stats.totalClientes)*100).toFixed(1)}%)`);

  console.log('\n---------------------------------------------------------------------------');
  console.log(' 3. RESULTADOS DE CONSULTAS Y FILTROS ESPECÍFICOS');
  console.log('---------------------------------------------------------------------------');
  console.log(` A) Clientes Premium (${premiums.length} registros):`);
  premiums.forEach(c => console.log(`    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Gasto: ${c.gasto} € | Compras: ${c.compras}`));

  console.log(`\n B) Clientes en Riesgo (${riesgo.length} registros):`);
  riesgo.forEach(c => console.log(`    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Días sin comprar: ${c.diasSinComprar} días | Gasto: ${c.gasto} €`));

  console.log(`\n C) Clientes con Gasto Superior a la Media (>${stats.gastoMedio} €) (${superanMedia.length} registros):`);
  console.log(`    Total clientes que superan el promedio: ${superanMedia.length} (${((superanMedia.length/stats.totalClientes)*100).toFixed(1)}% de la cartera)`);

  console.log('\n D) TOP 5 Clientes por Gasto Acumulado:');
  top5.forEach((c, idx) => console.log(`    ${idx + 1}. ${c.nombre.padEnd(22, ' ')} | Gasto: ${c.gasto} € | Segmento: ${c.segmento}`));

  console.log(`\n E) Clientes Inactivos (>60 días sin comprar) (${inactivos.length} registros):`);
  inactivos.forEach(c => console.log(`    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Inactividad: ${c.diasSinComprar} días`));

  console.log('\n---------------------------------------------------------------------------');
  console.log(' 4. PLAN DE RECOMENDACIONES COMERCIALES Y ESTRATEGIA');
  console.log('---------------------------------------------------------------------------');
  Object.keys(RECOMENDACIONES).forEach(seg => {
    const rec = RECOMENDACIONES[seg];
    console.log(`\n ► SEGMENTO: ${seg}`);
    console.log(`   Título  : ${rec.titulo}`);
    console.log('   Acciones:');
    rec.acciones.forEach(act => console.log(`     * ${act}`));
  });

  console.log('\n===========================================================================');
  console.log('                   FIN DEL INFORME - PROYECTO JAVASCRIPT                   ');
  console.log('===========================================================================\n');
}
