import { describe, expect, it } from "vitest";
import { FARM_LOGIN_URL, whatsappLink } from "./site";

describe("site links", () => {
  it("WhatsApp enquiries go to +91 9922566472", () => {
    expect(whatsappLink()).toBe("https://wa.me/919922566472");
  });

  it("WhatsApp link carries the enquiry message", () => {
    expect(whatsappLink("नमस्कार")).toBe(
      `https://wa.me/919922566472?text=${encodeURIComponent("नमस्कार")}`,
    );
  });

  it("Farm Login points to the farm app", () => {
    expect(FARM_LOGIN_URL).toBe("https://lovable.app");
  });
});
