/**
 * FASE 5: Generador e Impresor de Informe Consola
 */
import { calcularEstadisticas } from './estadisticas.js';

export function generarInformeTexto(clientesSegmentados, stats, premium, riesgo, supMedia, top5, inactivos, estrategias) {
  const fEuro = val => val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  let txt = `
===========================================================================
        PROYECTO JAVASCRIPT - ANALIZADOR INTELIGENTE DE CLIENTES V1       
                        INFORME DE AUDITORÍA Y SEGMENTACIÓN               
===========================================================================
Fecha de generación: ${new Date().toLocaleString()}

---------------------------------------------------------------------------
 1. RESUMEN DE ESTADÍSTICAS GLOBALES
---------------------------------------------------------------------------
 • Total de Clientes Analizados : ${stats.totalClientes}
 • Gasto Total Acumulado        : ${fEuro(stats.gastoTotal)}
 • Gasto Medio por Cliente      : ${fEuro(stats.gastoMedio)}
 • Gasto Máximo Registrado      : ${fEuro(stats.gastoMaximo)} (${stats.clienteMaximo.nombre})
 • Gasto Mínimo Registrado      : ${fEuro(stats.gastoMinimo)} (${stats.clienteMinimo.nombre})
 • Compras Totales / Medias     : ${stats.totalCompras} compras (${stats.comprasMedias.toFixed(2)} de media)
 • Edad Media de Clientes       : ${stats.edadMedia.toFixed(1)} años
 • Inactividad Media            : ${stats.inactividadMedia.toFixed(1)} días

---------------------------------------------------------------------------
 2. CLASIFICACIÓN Y SEGMENTACIÓN DEL DATASET
---------------------------------------------------------------------------
 • Segmento [PREMIUM  ] : ${premium.length} clientes (${((premium.length/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [ACTIVO   ] : ${clientesSegmentados.filter(c=>c.segmento==='ACTIVO').length} clientes (${((clientesSegmentados.filter(c=>c.segmento==='ACTIVO').length/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [OCASIONAL] : ${clientesSegmentados.filter(c=>c.segmento==='OCASIONAL').length} clientes (${((clientesSegmentados.filter(c=>c.segmento==='OCASIONAL').length/stats.totalClientes)*100).toFixed(1)}%)
 • Segmento [RIESGO   ] : ${riesgo.length} clientes (${((riesgo.length/stats.totalClientes)*100).toFixed(1)}%)

---------------------------------------------------------------------------
 3. RESULTADOS DE CONSULTAS Y FILTROS ESPECÍFICOS
---------------------------------------------------------------------------
 A) Clientes Premium (${premium.length} registros):
${premium.map(c => `    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Gasto: ${c.gasto} € | Compras: ${c.compras}`).join('\n')}

 B) Clientes en Riesgo (${riesgo.length} registros):
${riesgo.map(c => `    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Días sin comprar: ${c.diasSinComprar} días | Gasto: ${c.gasto} €`).join('\n')}

 C) Clientes con Gasto Superior a la Media (>${stats.gastoMedio.toFixed(2)} €) (${supMedia.length} registros):
    Total clientes que superan el promedio: ${supMedia.length} (${((supMedia.length/stats.totalClientes)*100).toFixed(1)}% de la cartera)

 D) TOP 5 Clientes por Gasto Acumulado:
${top5.map((c, i) => `    ${i+1}. ${c.nombre.padEnd(22, ' ')} | Gasto: ${c.gasto} € | Segmento: ${c.segmento}`).join('\n')}

 E) Clientes Inactivos (>60 días sin comprar) (${inactivos.length} registros):
${inactivos.map(c => `    - ID: ${c.id.toString().padStart(2, ' ')} | ${c.nombre.padEnd(22, ' ')} | Inactividad: ${c.diasSinComprar} días`).join('\n')}

---------------------------------------------------------------------------
 4. PLAN DE RECOMENDACIONES COMERCIALES Y ESTRATEGIA
---------------------------------------------------------------------------
`;

  Object.entries(estrategias).forEach(([seg, est]) => {
    txt += `
 ► SEGMENTO: ${seg}
   Título  : ${est.titulo}
   Acciones:
${est.acciones.map(a => `     * ${a}`).join('\n')}
`;
  });

  txt += `
===========================================================================
                   FIN DEL INFORME - PROYECTO JAVASCRIPT                   
===========================================================================
`;
  return txt;
}
