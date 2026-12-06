// src/filtros.js - FASE 4: Consultas y Filtros

import { SEGMENTOS, clasificarCliente } from './clasificacion.js';

export function obtenerPorSegmento(clientes, segmentoDeseado) {
  return clientes.filter(c => (c.segmento || clasificarCliente(c)) === segmentoDeseado);
}

export function obtenerGastoSuperiorMedia(clientes, gastoMedio) {
  return clientes.filter(c => c.gasto > gastoMedio);
}

export function obtenerTop5(clientes) {
  return [...clientes].sort((a, b) => b.gasto - a.gasto).slice(0, 5);
}

export function obtenerInactivos(clientes, diasLimite = 60) {
  return clientes.filter(c => c.diasSinComprar > diasLimite);
}
