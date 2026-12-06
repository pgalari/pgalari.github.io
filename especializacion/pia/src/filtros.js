/**
 * FASE 4: Consultas y Filtros Específicos
 */
import { SEGMENTOS } from './clasificacion.js';

export function obtenerClientesPorSegmento(clientesSegmentados, segmento) {
  return clientesSegmentados.filter(c => c.segmento === segmento);
}

export function obtenerClientesPremium(clientesSegmentados) {
  return obtenerClientesPorSegmento(clientesSegmentados, SEGMENTOS.PREMIUM);
}

export function obtenerClientesRiesgo(clientesSegmentados) {
  return obtenerClientesPorSegmento(clientesSegmentados, SEGMENTOS.RIESGO);
}

export function obtenerGastoSuperiorMedia(clientesSegmentados, gastoMedio) {
  return clientesSegmentados.filter(c => c.gasto > gastoMedio);
}

export function obtenerTop5Gasto(clientesSegmentados) {
  return [...clientesSegmentados]
    .sort((a, b) => b.gasto - a.gasto)
    .slice(0, 5);
}

export function obtenerInactivos(clientesSegmentados, umbralDias = 60) {
  return clientesSegmentados.filter(c => c.diasSinComprar > umbralDias);
}
