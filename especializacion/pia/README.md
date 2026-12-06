# PROYECTO JAVASCRIPT – ANALIZADOR INTELIGENTE DE CLIENTES V1

## 📌 Descripción del Proyecto
Aplicación desarrollada en **JavaScript nativo (ES Modules & Browser)** que realiza la auditoría, análisis estadístico, segmentación y recomendación comercial para una cartera de **50 clientes**.

---

## 🚀 Características y Fases Implementadas

* **FASE 1 - Datos:** Carga y validación estricta del dataset (`id`, `nombre`, `edad`, `compras`, `gasto`, `diasSinComprar`).
* **FASE 2 - Estadísticas:** Cálculo de KPIs globales mediante `reduce` y `map` (Gasto Total, Gasto Medio, Máximo, Mínimo, Compras Medias e Inactividad Media).
* **FASE 3 - Segmentación:** Clasificación dinámica en 4 categorías (`PREMIUM`, `ACTIVO`, `OCASIONAL`, `RIESGO`).
* **FASE 4 - Consultas:** Filtros avanzados por segmento, Top 5 gasto, inactivos (>60 días) y clientes sobre la media.
* **FASE 5 - Informe:** Generador de informe formateado por consola.
* **FASE 6 - Arquitectura:** Organización modular en `data/` y `src/` (`data.js`, `estadisticas.js`, `clasificacion.js`, `filtros.js`, `informe.js`, `recomendaciones.js`, `main.js`).
* **FASE 7 - Recomendaciones:** Estrategias comerciales personalizadas para cada segmento.
* **FASE Web / Interfaz:** Dashboard responsivo construido con **Bootstrap 5.0.2** e iconos vectoriales.

---

## 🛠️ Ejecución

### Opción 1: En el Navegador (GitHub Pages / Local)
Abrir `index.html` directamente en el navegador o acceder a la URL pública de GitHub Pages.

### Opción 2: En Consola (Node.js)
```bash
npm start
# O bien:
node src/main.js
```
