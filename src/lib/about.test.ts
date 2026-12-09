import { describe, expect, it } from "vitest";
import { feedbackMail } from "./about";

describe("feedbackMail", () => {
  it("writes to the wavetyper address with the version in the subject", () => {
    expect(feedbackMail("Lite 0.5.1")).toBe("mailto:hello@wavetyper.com?subject=wavetyper%20Lite%200.5.1%3A%20feedback");
  });

  it("leaves the version out while it is unknown", () => {
    expect(feedbackMail("")).toBe("mailto:hello@wavetyper.com?subject=wavetyper%3A%20feedback");
  });
});
