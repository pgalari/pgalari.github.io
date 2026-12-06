/**
 * FASE 3: Clasificación y Segmentación de Clientes
 */
export const SEGMENTOS = {
  PREMIUM: 'PREMIUM',
  ACTIVO: 'ACTIVO',
  OCASIONAL: 'OCASIONAL',
  RIESGO: 'RIESGO'
};

export function clasificarCliente(cliente) {
  if (cliente.diasSinComprar > 60) {
    return SEGMENTOS.RIESGO;
  }
  if (cliente.gasto >= 1500 || cliente.compras >= 18) {
    return SEGMENTOS.PREMIUM;
  }
  if (cliente.gasto >= 500 || cliente.compras >= 6) {
    return SEGMENTOS.ACTIVO;
  }
  return SEGMENTOS.OCASIONAL;
}

export function segmentarClientes(clientes) {
  return clientes.map(cliente => ({
    ...cliente,
    segmento: clasificarCliente(cliente)
  }));
}
