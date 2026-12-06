// src/informe.js - FASE 5: Informe en Consola

import { calcularEstadisticas } from './estadisticas.js';
import { clasificarTodos, SEGMENTOS } from './clasificacion.js';
import { obtenerPorSegmento, obtenerGastoSuperiorMedia, obtenerTop5, obtenerInactivos } from './filtros.js';
import { RECOMENDACIONES } from './recomendaciones.js';

export function generarInformeConsole(clientes) {
  const procesados = clasificarTodos(clientes);
  const stats = calcularEstadisticas(procesados);
  const premium = obtenerPorSegmento(procesados, SEGMENTOS.PREMIUM);
  const activos = obtenerPorSegmento(procesados, SEGMENTOS.ACTIVO);
  const ocasionales = obtenerPorSegmento(procesados, SEGMENTOS.OCASIONAL);
  const riesgo = obtenerPorSegmento(procesados, SEGMENTOS.RIESGO);
  const superanMedia = obtenerGastoSuperiorMedia(procesados, stats.gastoMedio);
  const top5 = obtenerTop5(procesados);
  const inactivos = obtenerInactivos(procesados, 60);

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
  console.log(` • Gasto Medio por Cliente      : ${stats.gastoMedio} €`);
  console.log(` • Gasto Máximo Registrado      : ${stats.gastoMaximo} € (${stats.clienteMaximo})`);
  console.log(` • Gasto Mínimo Registrado      : ${stats.gastoMinimo} € (${stats.clienteMinimo})`);
  console.log(` • Compras Totales / Medias     : ${stats.comprasTotales} compras (${stats.comprasMedias} de media)`);
  console.log(` • Edad Media de Clientes       : ${stats.edadMedia} años`);
  console.log(` • Inactividad Media            : ${stats.inactividadMedia} días`);

  console.log('\n---------------------------------------------------------------------------');
  console.log(' 2. CLASIFICACIÓN Y SEGMENTACIÓN DEL DATASET');
  console.log('---------------------------------------------------------------------------');
  console.log(` • Segmento [PREMIUM  ] : ${premium.length} clientes (${((premium.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [ACTIVO   ] : ${activos.length} clientes (${((activos.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [OCASIONAL] : ${ocasionales.length} clientes (${((ocasionales.length/stats.totalClientes)*100).toFixed(1)}%)`);
  console.log(` • Segmento [RIESGO   ] : ${riesgo.length} clientes (${((riesgo.length/stats.totalClientes)*100).toFixed(1)}%)`);
}
