import { describe, expect, it } from "vitest";
import { whatsappLink } from "./site";

describe("site links", () => {
  it("WhatsApp enquiries go to +91 9922566472", () => {
    expect(whatsappLink()).toBe("https://wa.me/919922566472");
  });

  it("WhatsApp link carries the enquiry message", () => {
    expect(whatsappLink("नमस्कार")).toBe(
      `https://wa.me/919922566472?text=${encodeURIComponent("नमस्कार")}`,
    );
  });
});
