/**
 * FASE 1: Carga y Validación de Datos
 */
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

export const CLIENTES_FALLBACK = [
  {"id": 1, "nombre": "Carlos Mendoza", "edad": 34, "compras": 17, "gasto": 2080.5, "diasSinComprar": 12},
  {"id": 2, "nombre": "Ana Sofía Gómez", "edad": 28, "compras": 19, "gasto": 2361.0, "diasSinComprar": 5},
  {"id": 3, "nombre": "Javier Hernández", "edad": 42, "compras": 21, "gasto": 2641.5, "diasSinComprar": 18},
  {"id": 4, "nombre": "Laura Ramos", "edad": 31, "compras": 23, "gasto": 2922.0, "diasSinComprar": 2},
  {"id": 5, "nombre": "Miguel Ángel Torres", "edad": 45, "compras": 25, "gasto": 3202.5, "diasSinComprar": 8},
  {"id": 6, "nombre": "Elena Beltrán", "edad": 29, "compras": 27, "gasto": 3483.0, "diasSinComprar": 15},
  {"id": 7, "nombre": "Fernando Castillo", "edad": 50, "compras": 29, "gasto": 3763.5, "diasSinComprar": 4},
  {"id": 8, "nombre": "Isabel Morales", "edad": 37, "compras": 31, "gasto": 4044.0, "diasSinComprar": 9},
  {"id": 9, "nombre": "Roberto Vargas", "edad": 33, "compras": 33, "gasto": 4324.5, "diasSinComprar": 1},
  {"id": 10, "nombre": "Patricia Aguilar", "edad": 39, "compras": 35, "gasto": 4605.0, "diasSinComprar": 6},
  {"id": 11, "nombre": "Gabriel Navarro", "edad": 26, "compras": 8, "gasto": 750.0, "diasSinComprar": 14},
  {"id": 12, "nombre": "Sofia Delgado", "edad": 30, "compras": 10, "gasto": 920.0, "diasSinComprar": 22},
  {"id": 13, "nombre": "Alejandro Peña", "edad": 48, "compras": 12, "gasto": 1100.0, "diasSinComprar": 7},
  {"id": 14, "nombre": "Carmen Blanco", "edad": 35, "compras": 9, "gasto": 840.5, "diasSinComprar": 30},
  {"id": 15, "nombre": "Daniel Cabrera", "edad": 27, "compras": 14, "gasto": 1350.0, "diasSinComprar": 11},
  {"id": 16, "nombre": "Lucía Campos", "edad": 32, "compras": 11, "gasto": 980.0, "diasSinComprar": 19},
  {"id": 17, "nombre": "Adrian Vega", "edad": 41, "compras": 15, "gasto": 1420.0, "diasSinComprar": 3},
  {"id": 18, "nombre": "Marta Fuentes", "edad": 24, "compras": 7, "gasto": 620.0, "diasSinComprar": 25},
  {"id": 19, "nombre": "Raúl Iglesias", "edad": 38, "compras": 13, "gasto": 1280.0, "diasSinComprar": 16},
  {"id": 20, "nombre": "Paula Morales", "edad": 36, "compras": 12, "gasto": 1500.0, "diasSinComprar": 10},
  {"id": 21, "nombre": "Jorge Giménez", "edad": 25, "compras": 3, "gasto": 220.0, "diasSinComprar": 40},
  {"id": 22, "nombre": "Silvia Rubio", "edad": 44, "compras": 13, "gasto": 1510.0, "diasSinComprar": 5},
  {"id": 23, "nombre": "Hugo Vidal", "edad": 33, "compras": 14, "gasto": 1555.0, "diasSinComprar": 13},
  {"id": 24, "nombre": "Natalia Marín", "edad": 29, "compras": 7, "gasto": 1600.0, "diasSinComprar": 21},
  {"id": 25, "nombre": "Óscar Reyes", "edad": 47, "compras": 8, "gasto": 1645.0, "diasSinComprar": 17},
  {"id": 26, "nombre": "Christina Santana", "edad": 30, "compras": 5, "gasto": 410.0, "diasSinComprar": 35},
  {"id": 27, "nombre": "Gonzalo Cruz", "edad": 52, "compras": 4, "gasto": 380.0, "diasSinComprar": 45},
  {"id": 28, "nombre": "Alicia Méndez", "edad": 23, "compras": 6, "gasto": 490.0, "diasSinComprar": 18},
  {"id": 29, "nombre": "Guillermo Diez", "edad": 39, "compras": 2, "gasto": 190.0, "diasSinComprar": 50},
  {"id": 30, "nombre": "Marina Gallego", "edad": 34, "compras": 5, "gasto": 450.0, "diasSinComprar": 28},
  {"id": 31, "nombre": "Emilio Calvo", "edad": 43, "compras": 3, "gasto": 280.0, "diasSinComprar": 55},
  {"id": 32, "nombre": "Nuria Vidal", "edad": 27, "compras": 4, "gasto": 320.0, "diasSinComprar": 32},
  {"id": 33, "nombre": "Jaime Cano", "edad": 36, "compras": 6, "gasto": 480.0, "diasSinComprar": 12},
  {"id": 34, "nombre": "Rosa Maria Prieto", "edad": 49, "compras": 2, "gasto": 150.0, "diasSinComprar": 42},
  {"id": 35, "nombre": "Manuel Salvador", "edad": 31, "compras": 5, "gasto": 430.0, "diasSinComprar": 20},
  {"id": 36, "nombre": "Beatriz Guerrero", "edad": 22, "compras": 4, "gasto": 357.0, "diasSinComprar": 15},
  {"id": 37, "nombre": "Alvaro Serrano", "edad": 40, "compras": 3, "gasto": 290.0, "diasSinComprar": 58},
  {"id": 38, "nombre": "Lorena Crespo", "edad": 28, "compras": 5, "gasto": 460.0, "diasSinComprar": 26},
  {"id": 39, "nombre": "Marcos Reyes", "edad": 46, "compras": 6, "gasto": 563.0, "diasSinComprar": 61},
  {"id": 40, "nombre": "Lorena Caballero", "edad": 35, "compras": 7, "gasto": 575.0, "diasSinComprar": 63},
  {"id": 41, "nombre": "Esteban Pastor", "edad": 51, "compras": 11, "gasto": 1380.0, "diasSinComprar": 73},
  {"id": 42, "nombre": "Yolanda Roman", "edad": 43, "compras": 12, "gasto": 1410.0, "diasSinComprar": 81},
  {"id": 43, "nombre": "Felipe Arias", "edad": 37, "compras": 13, "gasto": 1440.0, "diasSinComprar": 89},
  {"id": 44, "nombre": "Gema Bravo", "edad": 29, "compras": 14, "gasto": 1470.0, "diasSinComprar": 97},
  {"id": 45, "nombre": "Ignacio Sanz", "edad": 44, "compras": 15, "gasto": 1500.0, "diasSinComprar": 105},
  {"id": 46, "nombre": "Teresa Parejo", "edad": 38, "compras": 16, "gasto": 1530.0, "diasSinComprar": 113},
  {"id": 47, "nombre": "Rafaela Benítez", "edad": 50, "compras": 17, "gasto": 1560.0, "diasSinComprar": 121},
  {"id": 48, "nombre": "Héctor Soler", "edad": 32, "compras": 18, "gasto": 1590.0, "diasSinComprar": 129},
  {"id": 49, "nombre": "Clara Esteban", "edad": 27, "compras": 19, "gasto": 1620.0, "diasSinComprar": 137},
  {"id": 50, "nombre": "Tomás Crespo", "edad": 45, "compras": 20, "gasto": 1650.0, "diasSinComprar": 145}
];

export function validarCliente(c) {
  return (
    c &&
    typeof c.id === 'number' &&
    typeof c.nombre === 'string' && c.nombre.trim() !== '' &&
    typeof c.edad === 'number' && c.edad > 0 &&
    typeof c.compras === 'number' && c.compras >= 0 &&
    typeof c.gasto === 'number' && c.gasto >= 0 &&
    typeof c.diasSinComprar === 'number' && c.diasSinComprar >= 0
  );
}

export function cargarDatos() {
  try {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const jsonPath = join(__dirname, '../data/clientes.json');
    const rawData = readFileSync(jsonPath, 'utf-8');
    const clientes = JSON.parse(rawData);
    return clientes.filter(validarCliente);
  } catch (error) {
    return CLIENTES_FALLBACK.filter(validarCliente);
  }
}
