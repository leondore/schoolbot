// Tests must never reach a live API (ADR 0010 testing notes, ticket #2).
// Tests that need the real provider pass their own capturing `fetch`;
// anything falling back to the global one fails loudly instead.
import { beforeEach, vi } from "vitest";

const blockedFetch: typeof fetch = (input) => {
  const url = input instanceof Request ? input.url : String(input);
  return Promise.reject(
    new Error(`Live network calls are disabled in tests (attempted: ${url})`),
  );
};

beforeEach(() => {
  vi.stubGlobal("fetch", blockedFetch);
  vi.stubEnv("ANTHROPIC_API_KEY", undefined);
});
