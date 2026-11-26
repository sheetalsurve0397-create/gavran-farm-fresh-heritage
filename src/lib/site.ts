export const WHATSAPP_NUMBER = "919922566472";
export const WHATSAPP_DISPLAY = "+91 9922566472";
export const FARM_ADDRESS = {
  mr: "मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा",
  en: "At & Post Wadikotawade, Tal. Patan, District Satara",
};

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
