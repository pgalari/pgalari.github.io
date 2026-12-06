import { SEGMENTOS, clasificarTodos } from './clasificacion.js';
import { calcularEstadisticas } from './estadisticas.js';

export function obtenerClientesConSegmento(clientes) {
  return clasificarTodos(clientes);
}

export function obtenerPorSegmento(clientes, segmento) {
  const clasificados = clasificarTodos(clientes);
  return clasificados.filter(c => c.segmento === segmento);
}

export function obtenerGastoSuperiorMedia(clientes) {
  const stats = calcularEstadisticas(clientes);
  const clasificados = clasificarTodos(clientes);
  return clasificados.filter(c => c.gasto > stats.gastoMedio);
}

export function obtenerTop5PorGasto(clientes) {
  const clasificados = clasificarTodos(clientes);
  return [...clasificados].sort((a, b) => b.gasto - a.gasto).slice(0, 5);
}

export function obtenerInactivos(clientes, diasUmbral = 60) {
  const clasificados = clasificarTodos(clientes);
  return clasificados.filter(c => c.diasSinComprar > diasUmbral);
}
