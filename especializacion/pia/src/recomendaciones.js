import { SEGMENTOS } from './clasificacion.js';

export const RECOMENDACIONES = {
  [SEGMENTOS.PREMIUM]: {
    titulo: 'Estrategia de Fidelización VIP',
    badge: 'bg-warning text-dark',
    icono: 'bi-gem',
    acciones: [
      'Asignar gestor de cuenta personalizado.',
      'Ofrecer acceso anticipado a nuevos lanzamientos y ventas privadas.',
      'Otorgar invitaciones a eventos VIP y programa de puntos multiplicados.'
    ]
  },
  [SEGMENTOS.ACTIVO]: {
    titulo: 'Estrategia de Venta Cruzada y Frecuencia',
    badge: 'bg-success',
    icono: 'bi-lightning-charge-fill',
    acciones: [
      'Enviar recomendaciones de productos complementarios (cross-selling).',
      'Ofrecer descuentos escalonados por volumen de compra.',
      'Promover suscripciones o programas de fidelidad para aumentar el ticket medio.'
    ]
  },
  [SEGMENTOS.OCASIONAL]: {
    titulo: 'Estrategia de Conversión y Activación',
    badge: 'bg-info text-dark',
    icono: 'bi-cart-check-fill',
    acciones: [
      'Enviar cupones de descuento de bienvenida para la segunda compra.',
      'Configurar campañas automatizadas de email marketing con productos superventas.',
      'Ofrecer gastos de envío gratuitos por tiempo limitado para incentivar el pedido.'
    ]
  },
  [SEGMENTOS.RIESGO]: {
    titulo: 'Estrategia Urgente de Reenganche y Retención (Win-back)',
    badge: 'bg-danger',
    icono: 'bi-exclamation-triangle-fill',
    acciones: [
      'Lanzar campaña agresiva de reactivación ("¡Te echamos de menos!") con descuento exclusivo.',
      'Realizar encuesta rápida de satisfacción para detectar motivos de abandono.',
      'Contactar telefónicamente a los clientes de mayor gasto en riesgo de fuga.'
    ]
  }
};

export function obtenerRecomendacion(segmento) {
  return RECOMENDACIONES[segmento] || null;
}
