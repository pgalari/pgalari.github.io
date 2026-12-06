// src/app.js - Controlador Web (Bootstrap 5 + ES Modules)

import { cargarClientes } from './data.js';
import { calcularEstadisticas } from './estadisticas.js';
import { clasificarTodos, SEGMENTOS } from './clasificacion.js';
import { obtenerPorSegmento, obtenerGastoSuperiorMedia, obtenerTop5, obtenerInactivos } from './filtros.js';
import { obtenerRecomendacion } from './recomendaciones.js';

let clientesProcesados = [];
let filtroActual = 'TODOS';

document.addEventListener('DOMContentLoaded', async () => {
  await inicializarApp();
});

async function inicializarApp() {
  const statusElem = document.getElementById('statusBadge');
  if (statusElem) statusElem.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span> Cargando clientes...';

  const datosRaw = await cargarClientes();
  clientesProcesados = clasificarTodos(datosRaw);

  if (statusElem) {
    statusElem.className = 'badge bg-success-subtle text-success border border-success px-3 py-2';
    statusElem.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i> ${clientesProcesados.length} Registros Cargados y Validados`;
  }

  renderizarDashboard();
  configurarEventos();
}

function renderizarDashboard() {
  const stats = calcularEstadisticas(clientesProcesados);

  document.getElementById('kpiTotalClientes').textContent = stats.totalClientes;
  document.getElementById('kpiGastoTotal').textContent = `${stats.gastoTotal.toLocaleString('es-ES')} €`;
  document.getElementById('kpiGastoMedio').textContent = `${stats.gastoMedio.toLocaleString('es-ES')} €`;
  document.getElementById('kpiComprasMedias').textContent = `${stats.comprasMedias} / cliente`;
  document.getElementById('kpiInactividad').textContent = `${stats.inactividadMedia} días`;

  const premium = obtenerPorSegmento(clientesProcesados, SEGMENTOS.PREMIUM);
  const activos = obtenerPorSegmento(clientesProcesados, SEGMENTOS.ACTIVO);
  const ocasionales = obtenerPorSegmento(clientesProcesados, SEGMENTOS.OCASIONAL);
  const riesgo = obtenerPorSegmento(clientesProcesados, SEGMENTOS.RIESGO);
  const superanMedia = obtenerGastoSuperiorMedia(clientesProcesados, stats.gastoMedio);
  const top5 = obtenerTop5(clientesProcesados);
  const inactivos = obtenerInactivos(clientesProcesados, 60);

  document.getElementById('countTodos').textContent = clientesProcesados.length;
  document.getElementById('countPremium').textContent = premium.length;
  document.getElementById('countActivos').textContent = activos.length;
  document.getElementById('countOcasionales').textContent = ocasionales.length;
  document.getElementById('countRiesgo').textContent = riesgo.length;
  document.getElementById('countSuperanMedia').textContent = superanMedia.length;
  document.getElementById('countTop5').textContent = top5.length;
  document.getElementById('countInactivos').textContent = inactivos.length;

  aplicarFiltroYTabla();
}

function aplicarFiltroYTabla() {
  const stats = calcularEstadisticas(clientesProcesados);
  const busqueda = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();

  let listaFiltrada = [...clientesProcesados];

  switch (filtroActual) {
    case 'PREMIUM': listaFiltrada = obtenerPorSegmento(clientesProcesados, SEGMENTOS.PREMIUM); break;
    case 'ACTIVO': listaFiltrada = obtenerPorSegmento(clientesProcesados, SEGMENTOS.ACTIVO); break;
    case 'OCASIONAL': listaFiltrada = obtenerPorSegmento(clientesProcesados, SEGMENTOS.OCASIONAL); break;
    case 'RIESGO': listaFiltrada = obtenerPorSegmento(clientesProcesados, SEGMENTOS.RIESGO); break;
    case 'SUPERAN_MEDIA': listaFiltrada = obtenerGastoSuperiorMedia(clientesProcesados, stats.gastoMedio); break;
    case 'TOP5': listaFiltrada = obtenerTop5(clientesProcesados); break;
    case 'INACTIVOS': listaFiltrada = obtenerInactivos(clientesProcesados, 60); break;
    default: listaFiltrada = [...clientesProcesados];
  }

  if (busqueda) {
    listaFiltrada = listaFiltrada.filter(c => c.nombre.toLowerCase().includes(busqueda));
  }

  renderizarTabla(listaFiltrada);
}

function renderizarTabla(clientes) {
  const tbody = document.getElementById('tablaClientesBody');
  const emptyMsg = document.getElementById('emptyStateMsg');
  tbody.innerHTML = '';

  if (clientes.length === 0) {
    emptyMsg.classList.remove('d-none');
    return;
  }
  emptyMsg.classList.add('d-none');

  clientes.forEach(c => {
    const tr = document.createElement('tr');

    let badgeClass = 'bg-secondary';
    if (c.segmento === SEGMENTOS.PREMIUM) badgeClass = 'bg-warning text-dark fw-bold';
    if (c.segmento === SEGMENTOS.ACTIVO) badgeClass = 'bg-success';
    if (c.segmento === SEGMENTOS.OCASIONAL) badgeClass = 'bg-info text-dark';
    if (c.segmento === SEGMENTOS.RIESGO) badgeClass = 'bg-danger';

    tr.innerHTML = `
      <td class="fw-bold">#${String(c.id).padStart(2, '0')}</td>
      <td>
        <div class="fw-semibold">${c.nombre}</div>
        <div class="text-muted small">${c.edad} años</div>
      </td>
      <td>
        <span class="badge ${badgeClass} px-2 py-1">${c.segmento}</span>
      </td>
      <td class="fw-bold text-success">${c.gasto.toLocaleString('es-ES')} €</td>
      <td>${c.compras} pedidos</td>
      <td>
        <span class="${c.diasSinComprar > 60 ? 'text-danger fw-bold' : 'text-muted'}">
          ${c.diasSinComprar} días
        </span>
      </td>
      <td class="text-end">
        <button class="btn btn-sm btn-outline-primary btn-ver-detalle" data-id="${c.id}">
          <i class="bi bi-eye-fill"></i> Ficha
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.btn-ver-detalle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      mostrarModalCliente(id);
    });
  });
}

function mostrarModalCliente(id) {
  const cliente = clientesProcesados.find(c => c.id === id);
  if (!cliente) return;

  const rec = obtenerRecomendacion(cliente.segmento);

  document.getElementById('modalNombre').textContent = cliente.nombre;
  document.getElementById('modalId').textContent = `#${cliente.id}`;
  document.getElementById('modalEdad').textContent = `${cliente.edad} años`;
  document.getElementById('modalGasto').textContent = `${cliente.gasto.toLocaleString('es-ES')} €`;
  document.getElementById('modalCompras').textContent = `${cliente.compras} compras`;
  document.getElementById('modalDias').textContent = `${cliente.diasSinComprar} días`;
  document.getElementById('modalSegmentoBadge').textContent = cliente.segmento;
  document.getElementById('modalEstrategiaTitulo').textContent = rec.titulo;

  const listaAcciones = document.getElementById('modalAccionesList');
  listaAcciones.innerHTML = '';
  rec.acciones.forEach(act => {
    const li = document.createElement('li');
    li.className = 'list-group-item bg-transparent text-light border-secondary-subtle';
    li.innerHTML = `<i class="bi bi-check2-circle text-success me-2"></i> ${act}`;
    listaAcciones.appendChild(li);
  });

  const modalElem = new bootstrap.Modal(document.getElementById('clienteModal'));
  modalElem.show();
}

function configurarEventos() {
  document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active', 'btn-primary'));
      document.querySelectorAll('.btn-filter').forEach(b => b.classList.add('btn-outline-light'));

      const target = e.currentTarget;
      target.classList.remove('btn-outline-light');
      target.classList.add('active', 'btn-primary');

      filtroActual = target.getAttribute('data-filter');
      aplicarFiltroYTabla();
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      aplicarFiltroYTabla();
    });
  }
}
