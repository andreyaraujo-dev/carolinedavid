export const INSTAGRAM_HANDLE = '@anacaroline.d';
export const INSTAGRAM_URL = 'https://instagram.com/anacaroline.d';
export const EMAIL = 'anacarolinedavid@gmail.com';

/**
 * Número do WhatsApp no formato internacional, só dígitos (ex.: '5541999998888').
 * Enquanto estiver vazio, os botões de WhatsApp não aparecem no site.
 */
export const WHATSAPP_NUMBER = '';

export const WHATSAPP_MESSAGE =
  'Oi, Caroline! Vi seu portfólio e queria conversar sobre um projeto.';

export const whatsappUrl = (): string | null =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
    : null;
