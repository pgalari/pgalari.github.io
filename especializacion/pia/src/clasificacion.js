// src/clasificacion.js - FASE 3: Segmentación de Clientes

export const SEGMENTOS = {
  PREMIUM: 'PREMIUM',
  ACTIVO: 'ACTIVO',
  OCASIONAL: 'OCASIONAL',
  RIESGO: 'RIESGO'
};

export function clasificarCliente(cliente) {
  const { gasto, compras, diasSinComprar } = cliente;
  if (diasSinComprar > 60) return SEGMENTOS.RIESGO;
  if (gasto >= 1500 || compras >= 18) return SEGMENTOS.PREMIUM;
  if (gasto >= 500 || compras >= 6) return SEGMENTOS.ACTIVO;
  return SEGMENTOS.OCASIONAL;
}

export function clasificarTodos(clientes) {
  return clientes.map(c => ({
    ...c,
    segmento: clasificarCliente(c)
  }));
}
