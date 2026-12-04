/**
 * Datos de contacto del negocio. Cuando tengas el número, escríbelo solo con
 * dígitos e indicativo de país (Colombia: 57), por ejemplo '573001234567'.
 * Mientras no sea un número válido, los botones de WhatsApp llevan a #contacto.
 */
export const SITE = {
  whatsappNumber: '[NÚMERO DE WHATSAPP]',
  instagramHandle: 'labs_jm',
  instagramUrl: 'https://www.instagram.com/labs_jm/',
};

export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, quiero más información sobre los servicios de JM Labs.';

export function hasWhatsappNumber(number: string = SITE.whatsappNumber): boolean {
  return /^\d{8,15}$/.test(number);
}

export function whatsappHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  number: string = SITE.whatsappNumber,
): string {
  return hasWhatsappNumber(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : '#contacto';
}
