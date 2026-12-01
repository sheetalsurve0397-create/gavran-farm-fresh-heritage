import type { Lang, T } from "./i18n";

export const WHATSAPP_NUMBER = "919922566472";
export const WHATSAPP_DISPLAY = "+91 9922566472";
export const FARM_ADDRESS = {
  mr: "मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा",
  hi: "ग्राम व डाक वाडीकोतावडे, तहसील पाटण, जिला सातारा",
  en: "At & Post Wadikotawade, Tal. Patan, District Satara",
};

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function productInquiryMessage(name: T, lang: Lang): string {
  const productName = name[lang] ?? name.en;
  switch (lang) {
    case "mr":
      return `नमस्कार GavRan Farm, मला "${productName}" बद्दल चौकशी करायची आहे. कृपया या उत्पादनाची किंमत, सविस्तर माहिती आणि सध्याची उपलब्धता कळवाल का? धन्यवाद!`;
    case "hi":
      return `नमस्ते GavRan Farm, मुझे "${productName}" के बारे में पूछताछ करनी है। कृपया इस उत्पाद की कीमत, विस्तृत जानकारी और वर्तमान उपलब्धता बताएं। धन्यवाद!`;
    case "en":
      return `Hello GavRan Farm, I would like to enquire about "${productName}". Could you please share its price, details, and current availability? Thank you!`;
  }
}
