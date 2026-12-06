import { validarDataset } from './data.js';
import { calcularEstadisticas } from './estadisticas.js';
import { clasificarTodos, SEGMENTOS } from './clasificacion.js';
import {
  obtenerPorSegmento,
  obtenerGastoSuperiorMedia,
  obtenerTop5PorGasto,
  obtenerInactivos
} from './filtros.js';
import { RECOMENDACIONES } from './recomendaciones.js';

let rawDataset = [];
let datasetProcesado = [];

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('data/clientes.json');
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    rawDataset = await res.json();
    
    if (!validarDataset(rawDataset)) {
      alert('Error en la validación del dataset');
      return;
    }

    datasetProcesado = clasificarTodos(rawDataset);
    renderizarDashboard();
  } catch (err) {
    console.error('Error al cargar datos:', err);
  }
});

function renderizarDashboard() {
  const stats = calcularEstadisticas(rawDataset);
  
  // Update KPI Cards
  document.getElementById('stat-total-clientes').textContent = stats.totalClientes;
  document.getElementById('stat-gasto-total').textContent = `${stats.gastoTotal.toLocaleString('es-ES')} €`;
  document.getElementById('stat-gasto-medio').textContent = `${stats.gastoMedio.toLocaleString('es-ES')} €`;
  document.getElementById('stat-compras-medias').textContent = `${stats.comprasMedias} / cliente`;
  document.getElementById('stat-inactividad').textContent = `${stats.diasSinComprarMedio} días`;

  // Segment Count Badges
  const counts = {
    PREMIUM: datasetProcesado.filter(c => c.segmento === SEGMENTOS.PREMIUM).length,
    ACTIVO: datasetProcesado.filter(c => c.segmento === SEGMENTOS.ACTIVO).length,
    OCASIONAL: datasetProcesado.filter(c => c.segmento === SEGMENTOS.OCASIONAL).length,
    RIESGO: datasetProcesado.filter(c => c.segmento === SEGMENTOS.RIESGO).length
  };

  document.getElementById('badge-all').textContent = datasetProcesado.length;
  document.getElementById('badge-premium').textContent = counts.PREMIUM;
  document.getElementById('badge-activo').textContent = counts.ACTIVO;
  document.getElementById('badge-ocasional').textContent = counts.OCASIONAL;
  document.getElementById('badge-riesgo').textContent = counts.RIESGO;

  // Render Table
  renderizarTabla(datasetProcesado);

  // Render Recommendations Cards
  renderizarRecomendaciones();

  // Setup Event Listeners
  setupFiltros(stats);
}

function renderizarTabla(lista) {
  const tbody = document.getElementById('tbody-clientes');
  tbody.innerHTML = '';

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-muted">No se encontraron clientes para este filtro.</td></tr>`;
    return;
  }

  lista.forEach(c => {
    let badgeClass = 'bg-secondary';
    if (c.segmento === SEGMENTOS.PREMIUM) badgeClass = 'bg-warning text-dark';
    if (c.segmento === SEGMENTOS.ACTIVO) badgeClass = 'bg-success';
    if (c.segmento === SEGMENTOS.OCASIONAL) badgeClass = 'bg-info text-dark';
    if (c.segmento === SEGMENTOS.RIESGO) badgeClass = 'bg-danger';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <th scope="row" class="text-center">${c.id}</th>
      <td class="fw-bold">${c.nombre}</td>
      <td class="text-center">${c.edad}</td>
      <td class="text-center"><span class="badge bg-light text-dark border">${c.compras}</span></td>
      <td class="text-end fw-semibold text-primary">${c.gasto.toLocaleString('es-ES')} €</td>
      <td class="text-center">${c.diasSinComprar > 60 ? `<span class="badge bg-danger-subtle text-danger border border-danger">${c.diasSinComprar} días</span>` : `${c.diasSinComprar} días`}</td>
      <td class="text-center"><span class="badge ${badgeClass} fs-7">${c.segmento}</span></td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-primary btn-detail" data-id="${c.id}">
          <i class="bi bi-eye"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll('.btn-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = parseInt(e.currentTarget.getAttribute('data-id'));
      mostrarModalCliente(id);
    });
  });
}

function renderizarRecomendaciones() {
  const container = document.getElementById('container-recomendaciones');
  container.innerHTML = '';

  Object.keys(RECOMENDACIONES).forEach(segKey => {
    const rec = RECOMENDACIONES[segKey];
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3';
    col.innerHTML = `
      <div class="card h-100 shadow-sm border-0 card-recommendation">
        <div class="card-header border-0 bg-transparent pt-3">
          <span class="badge ${rec.badge} mb-2"><i class="bi ${rec.icono} me-1"></i>${segKey}</span>
          <h6 class="card-title fw-bold mb-0">${rec.titulo}</h6>
        </div>
        <div class="card-body">
          <ul class="list-unstyled mb-0 small text-secondary">
            ${rec.acciones.map(a => `<li class="mb-2"><i class="bi bi-check2-circle text-primary me-2"></i>${a}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

function setupFiltros(stats) {
  const btnGroup = document.getElementById('filter-btn-group');
  const searchInput = document.getElementById('search-input');

  btnGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    btnGroup.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    let resultado = [];

    switch (filter) {
      case 'ALL':
        resultado = datasetProcesado;
        break;
      case 'PREMIUM':
        resultado = obtenerPorSegmento(rawDataset, SEGMENTOS.PREMIUM);
        break;
      case 'ACTIVO':
        resultado = obtenerPorSegmento(rawDataset, SEGMENTOS.ACTIVO);
        break;
      case 'OCASIONAL':
        resultado = obtenerPorSegmento(rawDataset, SEGMENTOS.OCASIONAL);
        break;
      case 'RIESGO':
        resultado = obtenerPorSegmento(rawDataset, SEGMENTOS.RIESGO);
        break;
      case 'ABOVE_AVG':
        resultado = obtenerGastoSuperiorMedia(rawDataset);
        break;
      case 'TOP5':
        resultado = obtenerTop5PorGasto(rawDataset);
        break;
      case 'INACTIVE':
        resultado = obtenerInactivos(rawDataset);
        break;
      default:
        resultado = datasetProcesado;
    }

    renderizarTabla(resultado);
  });

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    const filtrados = datasetProcesado.filter(c => c.nombre.toLowerCase().includes(term));
    renderizarTabla(filtrados);
  });
}

function mostrarModalCliente(id) {
  const cliente = datasetProcesado.find(c => c.id === id);
  if (!cliente) return;

  const rec = RECOMENDACIONES[cliente.segmento];
  const modalTitle = document.getElementById('modalClienteTitle');
  const modalBody = document.getElementById('modalClienteBody');

  modalTitle.innerHTML = `<i class="bi bi-person-badge me-2"></i>${cliente.nombre} (ID: ${cliente.id})`;
  modalBody.innerHTML = `
    <div class="row g-3">
      <div class="col-6">
        <div class="p-3 bg-light rounded">
          <small class="text-muted d-block">Edad</small>
          <strong>${cliente.edad} años</strong>
        </div>
      </div>
      <div class="col-6">
        <div class="p-3 bg-light rounded">
          <small class="text-muted d-block">Segmento</small>
          <span class="badge ${rec.badge}">${cliente.segmento}</span>
        </div>
      </div>
      <div class="col-6">
        <div class="p-3 bg-light rounded">
          <small class="text-muted d-block">Compras Realizadas</small>
          <strong>${cliente.compras} pedidos</strong>
        </div>
      </div>
      <div class="col-6">
        <div class="p-3 bg-light rounded">
          <small class="text-muted d-block">Gasto Acumulado</small>
          <strong class="text-primary">${cliente.gasto.toLocaleString('es-ES')} €</strong>
        </div>
      </div>
      <div class="col-12">
        <div class="p-3 bg-light rounded">
          <small class="text-muted d-block">Inactividad</small>
          <strong>${cliente.diasSinComprar} días sin realizar compras</strong>
        </div>
      </div>
      <div class="col-12">
        <div class="card border-primary-subtle bg-primary-subtle text-primary-emphasis p-3">
          <h6 class="fw-bold"><i class="bi ${rec.icono} me-2"></i>Estrategia Recomendada</h6>
          <p class="mb-2 fw-semibold small">${rec.titulo}</p>
          <ul class="mb-0 ps-3 small">
            ${rec.acciones.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;

  const modal = new bootstrap.Modal(document.getElementById('modalClienteDetail'));
  modal.show();
}
