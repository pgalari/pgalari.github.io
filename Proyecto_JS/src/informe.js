import { calcularEstadisticas } from './estadisticas.js';
import { clasificarTodosLosClientes, SEGMENTOS } from './clasificacion.js';
import {
  obtenerPremium,
  obtenerRiesgo,
  obtenerGastoSuperiorMedia,
  obtenerTop5Gasto,
  obtenerInactivos
} from './filtros.js';
import { RECOMENDACIONES_COMERCIALES } from './recomendaciones.js';

export function generarInforme(clientes) {
  const stats = calcularEstadisticas(clientes);
  const clientesClasificados = clasificarTodosLosClientes(clientes);

  const premium = obtenerPremium(clientesClasificados);
  const riesgo = obtenerRiesgo(clientesClasificados);
  const supMedia = obtenerGastoSuperiorMedia(clientesClasificados);
  const top5 = obtenerTop5Gasto(clientesClasificados);
  const inactivos = obtenerInactivos(clientesClasificados);

  const conteoSegmentos = {
    [SEGMENTOS.PREMIUM]: premium.length,
    [SEGMENTOS.ACTIVO]: clientesClasificados.filter(c => c.segmento === SEGMENTOS.ACTIVO).length,
    [SEGMENTOS.OCASIONAL]: clientesClasificados.filter(c => c.segmento === SEGMENTOS.OCASIONAL).length,
    [SEGMENTOS.RIESGO]: riesgo.length
  };

  let informeText = `
===========================================================================
        PROYECTO JAVASCRIPT - ANALIZADOR INTELIGENTE DE CLIENTES V1       
                        INFORME DE AUDITORÍA Y SEGMENTACIÓN               
===========================================================================
Fecha de generación: ${new Date().toLocaleString('es-ES')}

---------------------------------------------------------------------------
 1. RESUMEN DE ESTADÍSTICAS GLOBALES
---------------------------------------------------------------------------
 • Total de Clientes Analizados : ${stats.totalClientes}
 • Gasto Total Acumulado        : ${stats.gastoTotal.toLocaleString('es-ES')} €
 • Gasto Medio por Cliente      : ${stats.gastoMedio} €
 • Gasto Máximo Registrado      : ${stats.gastoMaximo} € (${stats.clienteMaximo})
 • Gasto Mínimo Registrado      : ${stats.gastoMinimo} € (${stats.clienteMinimo})
 • Compras Totales / Medias     : ${stats.comprasTotales} compras (${stats.comprasMedias} de media)
 • Edad Media de Clientes       : ${stats.edadMedia} años
 • Inactividad Media            : ${stats.diasSinComprarMedio} días

---------------------------------------------------------------------------
 2. CLASIFICACIÓN Y SEGMENTACIÓN DEL DATASET
---------------------------------------------------------------------------
 • Segmento [PREMIUM  ] : ${conteoSegmentos.PREMIUM} clientes (${((conteoSegmentos.PREMIUM/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [ACTIVO   ] : ${conteoSegmentos.ACTIVO} clientes (${((conteoSegmentos.ACTIVO/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [OCASIONAL] : ${conteoSegmentos.OCASIONAL} clientes (${((conteoSegmentos.OCASIONAL/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [RIESGO   ] : ${conteoSegmentos.RIESGO} clientes (${((conteoSegmentos.RIESGO/stats.totalClientes)*100).toFixed(1)}%)

---------------------------------------------------------------------------
 3. RESULTADOS DE CONSULTAS Y FILTROS ESPECÍFICOS
---------------------------------------------------------------------------
 A) Clientes Premium (${premium.length} registros):
${premium.map(c => `    - ID: ${String(c.id).padStart(2, ' ')} | ${c.nombre.padEnd(23, ' ')} | Gasto: ${c.gasto} € | Compras: ${c.compras}`).join('\n')}

 B) Clientes en Riesgo (${riesgo.length} registros):
${riesgo.map(c => `    - ID: ${String(c.id).padStart(2, ' ')} | ${c.nombre.padEnd(23, ' ')} | Días sin comprar: ${c.diasSinComprar} días | Gasto: ${c.gasto} €`).join('\n')}

 C) Clientes con Gasto Superior a la Media (>${stats.gastoMedio} €) (${supMedia.length} registros):
    Total clientes que superan el promedio: ${supMedia.length} (${((supMedia.length/stats.totalClientes)*100).toFixed(1)}% de la cartera)

 D) TOP 5 Clientes por Gasto Acumulado:
${top5.map((c, i) => `    ${i+1}. ${c.nombre.padEnd(23, ' ')} | Gasto: ${c.gasto} € | Segmento: ${c.segmento}`).join('\n')}

 E) Clientes Inactivos (>60 días sin comprar) (${inactivos.length} registros):
${inactivos.map(c => `    - ID: ${String(c.id).padStart(2, ' ')} | ${c.nombre.padEnd(23, ' ')} | Inactividad: ${c.diasSinComprar} días`).join('\n')}

---------------------------------------------------------------------------
 4. PLAN DE RECOMENDACIONES COMERCIALES Y ESTRATEGIA
---------------------------------------------------------------------------
`;

  Object.keys(RECOMENDACIONES_COMERCIALES).forEach(seg => {
    const rec = RECOMENDACIONES_COMERCIALES[seg];
    informeText += `
 ► SEGMENTO: ${seg}
   Título  : ${rec.titulo}
   Acciones:
${rec.acciones.map(a => `     * ${a}`).join('\n')}
`;
  });

  informeText += `
===========================================================================
                   FIN DEL INFORME - PROYECTO JAVASCRIPT                   
===========================================================================
`;

  return informeText;
}
