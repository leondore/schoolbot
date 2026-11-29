import { describe, expect, it } from "vitest";

describe("test environment", () => {
  it("blocks live network calls through the global fetch", async () => {
    await expect(fetch("https://example.invalid/v1/messages")).rejects.toThrow(
      /live network calls are disabled in tests/i,
    );
  });

  it("hides any Anthropic API key from the environment", () => {
    expect(process.env["ANTHROPIC_API_KEY"]).toBeUndefined();
  });
});
