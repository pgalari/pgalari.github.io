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
  if (cliente.gasto >= 1500 || cliente.compras >= 15) {
    return SEGMENTOS.PREMIUM;
  }
  if (cliente.gasto >= 500 || cliente.compras >= 6) {
    return SEGMENTOS.ACTIVO;
  }
  return SEGMENTOS.OCASIONAL;
}

export function clasificarTodosLosClientes(clientes) {
  return clientes.map(c => ({
    ...c,
    segmento: clasificarCliente(c)
  }));
}
