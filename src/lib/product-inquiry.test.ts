import { describe, expect, it } from "vitest";
import { products } from "./content";
import { productInquiryMessage, whatsappLink } from "./site";

describe("product WhatsApp inquiries", () => {
  for (const product of products) {
    for (const lang of ["mr", "hi", "en"] as const) {
      it(`encodes and targets ${product.id} in ${lang}`, () => {
        const message = productInquiryMessage(product.name, lang);
        const link = whatsappLink(message);
        const url = new URL(link);
        expect(url.origin + url.pathname).toBe("https://wa.me/919922566472");
        expect(url.searchParams.get("text")).toBe(message);
        expect(link).toBe(`https://wa.me/919922566472?text=${encodeURIComponent(message)}`);
        expect(message).toContain(product.name[lang]);
        for (const other of ["mr", "hi", "en"] as const) {
          if (other !== lang) expect(message).not.toBe(productInquiryMessage(product.name, other));
        }
      });
    }
  }
});