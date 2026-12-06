/**
 * FASE 2: Métricas y Estadísticas Globales
 */
export function calcularEstadisticas(clientes) {
  if (!clientes || clientes.length === 0) return null;

  const totalClientes = clientes.length;

  const gastoTotal = clientes.reduce((acc, c) => acc + c.gasto, 0);
  const gastoMedio = gastoTotal / totalClientes;

  const gastoMaximo = Math.max(...clientes.map(c => c.gasto));
  const gastoMinimo = Math.min(...clientes.map(c => c.gasto));

  const clienteMaximo = clientes.find(c => c.gasto === gastoMaximo);
  const clienteMinimo = clientes.find(c => c.gasto === gastoMinimo);

  const totalCompras = clientes.reduce((acc, c) => acc + c.compras, 0);
  const comprasMedias = totalCompras / totalClientes;

  const edadMedia = clientes.reduce((acc, c) => acc + c.edad, 0) / totalClientes;
  const inactividadMedia = clientes.reduce((acc, c) => acc + c.diasSinComprar, 0) / totalClientes;

  return {
    totalClientes,
    gastoTotal,
    gastoMedio,
    gastoMaximo,
    gastoMinimo,
    clienteMaximo,
    clienteMinimo,
    totalCompras,
    comprasMedias,
    edadMedia,
    inactividadMedia
  };
}
