import fs from 'fs';
import path from 'path';

export const clientesFallback = [
  {
    "id": 1,
    "nombre": "Carlos Mendoza",
    "edad": 42,
    "compras": 17,
    "gasto": 2080.5,
    "diasSinComprar": 12
  },
  {
    "id": 2,
    "nombre": "Ana Sofía Gómez",
    "edad": 29,
    "compras": 19,
    "gasto": 2361.0,
    "diasSinComprar": 5
  },
  {
    "id": 3,
    "nombre": "Javier Hernández",
    "edad": 35,
    "compras": 21,
    "gasto": 2641.5,
    "diasSinComprar": 18
  },
  {
    "id": 4,
    "nombre": "Laura Ramos",
    "edad": 48,
    "compras": 23,
    "gasto": 2922.0,
    "diasSinComprar": 8
  },
  {
    "id": 5,
    "nombre": "Miguel Ángel Torres",
    "edad": 31,
    "compras": 25,
    "gasto": 3202.5,
    "diasSinComprar": 3
  },
  {
    "id": 6,
    "nombre": "Elena Beltrán",
    "edad": 54,
    "compras": 27,
    "gasto": 3483.0,
    "diasSinComprar": 15
  },
  {
    "id": 7,
    "nombre": "Fernando Castillo",
    "edad": 39,
    "compras": 29,
    "gasto": 3763.5,
    "diasSinComprar": 2
  },
  {
    "id": 8,
    "nombre": "Isabel Morales",
    "edad": 26,
    "compras": 31,
    "gasto": 4044.0,
    "diasSinComprar": 9
  },
  {
    "id": 9,
    "nombre": "Roberto Vargas",
    "edad": 45,
    "compras": 33,
    "gasto": 4324.5,
    "diasSinComprar": 1
  },
  {
    "id": 10,
    "nombre": "Patricia Aguilar",
    "edad": 50,
    "compras": 35,
    "gasto": 4605.0,
    "diasSinComprar": 7
  },
  {
    "id": 11,
    "nombre": "Gabriel Ruiz",
    "edad": 22,
    "compras": 8,
    "gasto": 650.0,
    "diasSinComprar": 14
  },
  {
    "id": 12,
    "nombre": "Carmen Navarro",
    "edad": 37,
    "compras": 10,
    "gasto": 890.0,
    "diasSinComprar": 22
  },
  {
    "id": 13,
    "nombre": "Diego Jiménez",
    "edad": 41,
    "compras": 12,
    "gasto": 1120.0,
    "diasSinComprar": 19
  },
  {
    "id": 14,
    "nombre": "Sofia Domínguez",
    "edad": 30,
    "compras": 9,
    "gasto": 780.0,
    "diasSinComprar": 28
  },
  {
    "id": 15,
    "nombre": "Alejandro Gil",
    "edad": 33,
    "compras": 11,
    "gasto": 990.0,
    "diasSinComprar": 10
  },
  {
    "id": 16,
    "nombre": "Marta Serrano",
    "edad": 27,
    "compras": 14,
    "gasto": 1250.0,
    "diasSinComprar": 15
  },
  {
    "id": 17,
    "nombre": "Raúl Blanco",
    "edad": 46,
    "compras": 7,
    "gasto": 580.0,
    "diasSinComprar": 35
  },
  {
    "id": 18,
    "nombre": "Lucía Molina",
    "edad": 25,
    "compras": 15,
    "gasto": 1340.0,
    "diasSinComprar": 8
  },
  {
    "id": 19,
    "nombre": "Adrián Delgado",
    "edad": 38,
    "compras": 13,
    "gasto": 1180.0,
    "diasSinComprar": 20
  },
  {
    "id": 20,
    "nombre": "Paula Morales",
    "edad": 43,
    "compras": 12,
    "gasto": 1500.0,
    "diasSinComprar": 11
  },
  {
    "id": 21,
    "nombre": "Gonzalo Ortiz",
    "edad": 36,
    "compras": 6,
    "gasto": 510.0,
    "diasSinComprar": 40
  },
  {
    "id": 22,
    "nombre": "Silvia Rubio",
    "edad": 28,
    "compras": 13,
    "gasto": 1510.0,
    "diasSinComprar": 16
  },
  {
    "id": 23,
    "nombre": "Hugo Vidal",
    "edad": 32,
    "compras": 14,
    "gasto": 1555.0,
    "diasSinComprar": 25
  },
  {
    "id": 24,
    "nombre": "Natalia Marín",
    "edad": 24,
    "compras": 7,
    "gasto": 1600.0,
    "diasSinComprar": 30
  },
  {
    "id": 25,
    "nombre": "Óscar Reyes",
    "edad": 49,
    "compras": 8,
    "gasto": 1645.0,
    "diasSinComprar": 18
  },
  {
    "id": 26,
    "nombre": "Alicia Campos",
    "edad": 34,
    "compras": 4,
    "gasto": 420.0,
    "diasSinComprar": 21
  },
  {
    "id": 27,
    "nombre": "David Lorenzo",
    "edad": 21,
    "compras": 2,
    "gasto": 180.0,
    "diasSinComprar": 45
  },
  {
    "id": 28,
    "nombre": "Sonia Vega",
    "edad": 52,
    "compras": 5,
    "gasto": 480.0,
    "diasSinComprar": 12
  },
  {
    "id": 29,
    "nombre": "Jorge Fuentes",
    "edad": 40,
    "compras": 3,
    "gasto": 290.0,
    "diasSinComprar": 50
  },
  {
    "id": 30,
    "nombre": "Eva Díez",
    "edad": 29,
    "compras": 5,
    "gasto": 410.0,
    "diasSinComprar": 17
  },
  {
    "id": 31,
    "nombre": "Manuel Caballero",
    "edad": 44,
    "compras": 4,
    "gasto": 360.0,
    "diasSinComprar": 33
  },
  {
    "id": 32,
    "nombre": "Irene Nieto",
    "edad": 31,
    "compras": 3,
    "gasto": 240.0,
    "diasSinComprar": 29
  },
  {
    "id": 33,
    "nombre": "Rubén Pascual",
    "edad": 23,
    "compras": 2,
    "gasto": 195.0,
    "diasSinComprar": 14
  },
  {
    "id": 34,
    "nombre": "Cristina Herrero",
    "edad": 37,
    "compras": 5,
    "gasto": 470.0,
    "diasSinComprar": 22
  },
  {
    "id": 35,
    "nombre": "Alberto Montero",
    "edad": 47,
    "compras": 4,
    "gasto": 380.0,
    "diasSinComprar": 38
  },
  {
    "id": 36,
    "nombre": "Rosa Maria Prieto",
    "edad": 55,
    "compras": 1,
    "gasto": 150.0,
    "diasSinComprar": 55
  },
  {
    "id": 37,
    "nombre": "Enrique Hidalgo",
    "edad": 28,
    "compras": 3,
    "gasto": 275.0,
    "diasSinComprar": 19
  },
  {
    "id": 38,
    "nombre": "Lorena Crespo",
    "edad": 33,
    "compras": 4,
    "gasto": 357.0,
    "diasSinComprar": 42
  },
  {
    "id": 39,
    "nombre": "Marcos Reyes",
    "edad": 45,
    "compras": 6,
    "gasto": 563.0,
    "diasSinComprar": 61
  },
  {
    "id": 40,
    "nombre": "Lorena Caballero",
    "edad": 39,
    "compras": 7,
    "gasto": 575.0,
    "diasSinComprar": 63
  },
  {
    "id": 41,
    "nombre": "Esteban Pastor",
    "edad": 51,
    "compras": 11,
    "gasto": 1380.0,
    "diasSinComprar": 73
  },
  {
    "id": 42,
    "nombre": "Yolanda Roman",
    "edad": 43,
    "compras": 12,
    "gasto": 1410.0,
    "diasSinComprar": 81
  },
  {
    "id": 43,
    "nombre": "Felipe Arias",
    "edad": 38,
    "compras": 13,
    "gasto": 1440.0,
    "diasSinComprar": 89
  },
  {
    "id": 44,
    "nombre": "Gema Bravo",
    "edad": 30,
    "compras": 14,
    "gasto": 1470.0,
    "diasSinComprar": 97
  },
  {
    "id": 45,
    "nombre": "Ignacio Sanz",
    "edad": 47,
    "compras": 15,
    "gasto": 1500.0,
    "diasSinComprar": 105
  },
  {
    "id": 46,
    "nombre": "Teresa Parejo",
    "edad": 34,
    "compras": 16,
    "gasto": 1530.0,
    "diasSinComprar": 113
  },
  {
    "id": 47,
    "nombre": "Rafaela Benítez",
    "edad": 58,
    "compras": 17,
    "gasto": 1560.0,
    "diasSinComprar": 121
  },
  {
    "id": 48,
    "nombre": "Héctor Soler",
    "edad": 40,
    "compras": 18,
    "gasto": 1590.0,
    "diasSinComprar": 129
  },
  {
    "id": 49,
    "nombre": "Clara Esteban",
    "edad": 29,
    "compras": 19,
    "gasto": 1620.0,
    "diasSinComprar": 137
  },
  {
    "id": 50,
    "nombre": "Tomás Crespo",
    "edad": 53,
    "compras": 20,
    "gasto": 1650.0,
    "diasSinComprar": 145
  }
];

export function validarCliente(cliente) {
  return (
    typeof cliente.id === 'number' &&
    typeof cliente.nombre === 'string' && cliente.nombre.trim() !== '' &&
    typeof cliente.edad === 'number' && cliente.edad > 0 &&
    typeof cliente.compras === 'number' && cliente.compras >= 0 &&
    typeof cliente.gasto === 'number' && cliente.gasto >= 0 &&
    typeof cliente.diasSinComprar === 'number' && cliente.diasSinComprar >= 0
  );
}

export function cargarClientes(filePath = './data/clientes.json') {
  try {
    const rawData = fs.readFileSync(path.resolve(filePath), 'utf-8');
    const clientes = JSON.parse(rawData);
    const validos = clientes.filter(validarCliente);
    return validos;
  } catch (error) {
    return clientesFallback.filter(validarCliente);
  }
}
