import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function cargarClientes() {
  if (typeof window !== 'undefined') {
    return [];
  } else {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const ruta = path.join(__dirname, '../data/clientes.json');
    const raw = fs.readFileSync(ruta, 'utf-8');
    return JSON.parse(raw);
  }
}

export function validarCliente(c) {
  return typeof c.id === 'number' &&
         typeof c.nombre === 'string' &&
         typeof c.edad === 'number' &&
         typeof c.compras === 'number' &&
         typeof c.gasto === 'number' &&
         typeof c.diasSinComprar === 'number';
}

export function validarDataset(dataset) {
  if (!Array.isArray(dataset)) return false;
  return dataset.every(validarCliente);
}
