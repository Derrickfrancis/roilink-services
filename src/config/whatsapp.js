// ⚠️ Replace the placeholder below with the real number (with country code,
// no "+", no spaces — e.g. 2348012345678) before going live.
export const WHATSAPP_NUMBER = "2349028323536";

/**
 * Builds a wa.me link that opens a chat with the number above.
 * @param {string} message - optional pre-filled message
 */
export function getWhatsAppLink(
  message = "Hi RoiLink Services, I'd like to find out more about your services.",
) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
