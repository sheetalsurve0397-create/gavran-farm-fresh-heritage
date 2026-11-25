import { describe, expect, it } from "vitest";
import { visitorOperation } from "./visitor-count";
describe("visitor counter", () => {
  it("records only the first visit in a browser session", () => {
    expect(visitorOperation(true, false)).toBe("record_visit");
    expect(visitorOperation(true, true)).toBe("get_visit_count");
  });
  it("dashboard reads never add visits", () => {
    expect(visitorOperation(false, false)).toBe("get_visit_count");
    expect(visitorOperation(false, true)).toBe("get_visit_count");
  });
});
