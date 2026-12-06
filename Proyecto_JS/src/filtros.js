import { SEGMENTOS, clasificarCliente } from './clasificacion.js';
import { calcularEstadisticas } from './estadisticas.js';

export function obtenerClientesPorSegmento(clientes, segmentoBuscado) {
  return clientes
    .map(c => ({ ...c, segmento: c.segmento || clasificarCliente(c) }))
    .filter(c => c.segmento === segmentoBuscado);
}

export function obtenerPremium(clientes) {
  return obtenerClientesPorSegmento(clientes, SEGMENTOS.PREMIUM);
}

export function obtenerRiesgo(clientes) {
  return obtenerClientesPorSegmento(clientes, SEGMENTOS.RIESGO);
}

export function obtenerInactivos(clientes, diasLimite = 60) {
  return clientes.filter(c => c.diasSinComprar > diasLimite);
}

export function obtenerGastoSuperiorMedia(clientes) {
  const stats = calcularEstadisticas(clientes);
  return clientes.filter(c => c.gasto > stats.gastoMedio);
}

export function obtenerTop5Gasto(clientes) {
  return [...clientes]
    .sort((a, b) => b.gasto - a.gasto)
    .slice(0, 5)
    .map(c => ({ ...c, segmento: c.segmento || clasificarCliente(c) }));
}
