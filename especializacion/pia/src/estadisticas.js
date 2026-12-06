// src/estadisticas.js - FASE 2: Cálculo de Estadísticas Globales

export function calcularEstadisticas(clientes) {
  if (!Array.isArray(clientes) || clientes.length === 0) {
    return {
      totalClientes: 0, gastoTotal: 0, gastoMedio: 0, gastoMaximo: 0,
      clienteMaximo: null, gastoMinimo: 0, clienteMinimo: null,
      comprasMedias: 0, comprasTotales: 0, edadMedia: 0, inactividadMedia: 0
    };
  }

  const totalClientes = clientes.length;
  const gastoTotal = clientes.reduce((acc, c) => acc + c.gasto, 0);
  const gastoMedio = gastoTotal / totalClientes;
  const comprasTotales = clientes.reduce((acc, c) => acc + c.compras, 0);
  const comprasMedias = comprasTotales / totalClientes;
  const edadTotal = clientes.reduce((acc, c) => acc + c.edad, 0);
  const edadMedia = edadTotal / totalClientes;
  const inactividadTotal = clientes.reduce((acc, c) => acc + c.diasSinComprar, 0);
  const inactividadMedia = inactividadTotal / totalClientes;

  let clienteMaximo = clientes[0];
  let clienteMinimo = clientes[0];

  for (const c of clientes) {
    if (c.gasto > clienteMaximo.gasto) clienteMaximo = c;
    if (c.gasto < clienteMinimo.gasto) clienteMinimo = c;
  }

  return {
    totalClientes,
    gastoTotal: Number(gastoTotal.toFixed(2)),
    gastoMedio: Number(gastoMedio.toFixed(2)),
    gastoMaximo: clienteMaximo.gasto,
    clienteMaximo: clienteMaximo.nombre,
    gastoMinimo: clienteMinimo.gasto,
    clienteMinimo: clienteMinimo.nombre,
    comprasTotales,
    comprasMedias: Number(comprasMedias.toFixed(2)),
    edadMedia: Number(edadMedia.toFixed(1)),
    inactividadMedia: Number(inactividadMedia.toFixed(1))
  };
}
