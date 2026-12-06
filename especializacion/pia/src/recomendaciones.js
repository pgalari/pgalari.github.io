// src/recomendaciones.js - FASE 7: Recomendaciones Comerciales

export const RECOMENDACIONES = {
  PREMIUM: {
    titulo: "Estrategia de Fidelización VIP",
    acciones: [
      "Asignar gestor de cuenta personalizado.",
      "Ofrecer acceso anticipado a nuevos lanzamientos y ventas privadas.",
      "Otorgar invitaciones a eventos VIP y programa de puntos multiplicados."
    ]
  },
  ACTIVO: {
    titulo: "Estrategia de Venta Cruzada y Frecuencia",
    acciones: [
      "Enviar recomendaciones de productos complementarios (cross-selling).",
      "Ofrecer descuentos escalonados por volumen de compra.",
      "Promover suscripciones o programas de fidelidad para aumentar el ticket medio."
    ]
  },
  OCASIONAL: {
    titulo: "Estrategia de Conversión y Activación",
    acciones: [
      "Enviar cupones de descuento de bienvenida para la segunda compra.",
      "Configurar campañas automatizadas de email marketing con productos superventas.",
      "Ofrecer gastos de envío gratuitos por tiempo limitado para incentivar el pedido."
    ]
  },
  RIESGO: {
    titulo: "Estrategia Urgente de Reenganche y Retención (Win-back)",
    acciones: [
      "Lanzar campaña agresiva de reactivación ('¡Te echamos de menos!') con descuento exclusivo.",
      "Realizar encuesta rápida de satisfacción para detectar motivos de abandono.",
      "Contactar telefónicamente a los clientes de mayor gasto en riesgo de fuga."
    ]
  }
};

export function obtenerRecomendacion(segmento) {
  return RECOMENDACIONES[segmento] || {
    titulo: "Estrategia General",
    acciones: ["Mantener seguimiento de hábitos de compra."]
  };
}
