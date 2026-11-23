export const WHATSAPP_NUMBER = "919922566472";
export const WHATSAPP_DISPLAY = "+91 9922566472";
export const FARM_LOGIN_URL = "https://lovable.app";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
