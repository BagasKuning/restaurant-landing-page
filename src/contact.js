// wa.me only accepts the number as digits with country code: no "+", spaces or dashes.
const WHATSAPP_NUMBER = "6285834244858";

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY = whatsappUrl(
  "Halo Chill Corner, saya ingin bertanya tentang menu dan reservasi."
);
