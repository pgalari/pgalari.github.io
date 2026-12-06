export function calcularEstadisticas(clientes) {
  if (!clientes || clientes.length === 0) {
    return { totalClientes: 0, gastoTotal: 0, gastoMedio: 0, gastoMaximo: 0, clienteMaxGasto: null, gastoMinimo: 0, clienteMinGasto: null, comprasTotales: 0, comprasMedias: 0, edadMedia: 0, diasSinComprarMedio: 0 };
  }

  const totalClientes = clientes.length;
  const gastoTotal = clientes.reduce((acc, c) => acc + c.gasto, 0);
  const gastoMedio = gastoTotal / totalClientes;

  const maxCliente = clientes.reduce((max, c) => (c.gasto > max.gasto ? c : max), clientes[0]);
  const minCliente = clientes.reduce((min, c) => (c.gasto < min.gasto ? c : min), clientes[0]);

  const comprasTotales = clientes.reduce((acc, c) => acc + c.compras, 0);
  const comprasMedias = comprasTotales / totalClientes;

  const edadTotal = clientes.reduce((acc, c) => acc + c.edad, 0);
  const edadMedia = edadTotal / totalClientes;

  const diasTotales = clientes.reduce((acc, c) => acc + c.diasSinComprar, 0);
  const diasSinComprarMedio = diasTotales / totalClientes;

  return {
    totalClientes,
    gastoTotal: Number(gastoTotal.toFixed(2)),
    gastoMedio: Number(gastoMedio.toFixed(2)),
    gastoMaximo: maxCliente.gasto,
    clienteMaxGasto: maxCliente,
    gastoMinimo: minCliente.gasto,
    clienteMinGasto: minCliente,
    comprasTotales,
    comprasMedias: Number(comprasMedias.toFixed(2)),
    edadMedia: Number(edadMedia.toFixed(1)),
    diasSinComprarMedio: Number(diasSinComprarMedio.toFixed(1))
  };
}
