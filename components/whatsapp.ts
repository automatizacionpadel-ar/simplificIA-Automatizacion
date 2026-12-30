export const WHATSAPP_NUMBER = '5491133680235';

export const buildWhatsAppLink = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_MESSAGES = {
  fidelizacion: 'Hola, quiero probar la tarjeta de fidelización',
  ejemploWeb: 'Hola, quiero mi ejemplo gratis de web con turnos',
  empresas: 'Hola, quiero consultar por un sistema a medida para mi empresa',
  logistica: 'Hola, vi el ejemplo de logística en la web de Simplificia y quiero consultar por un sistema para mi empresa',
  consulta: 'Hola, quiero consultar por un sistema a medida para mi empresa',
} as const;
