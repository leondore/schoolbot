// Tests must never reach a live API (ticket #2). Tests that need the real
// provider pass their own capturing `fetch`; anything falling back to the
// global one fails loudly instead.
import { beforeEach, vi } from "vitest";

const blockedFetch: typeof fetch = (input) => {
  const url = input instanceof Request ? input.url : String(input);
  return Promise.reject(
    new Error(`Live network calls are disabled in tests (attempted: ${url})`),
  );
};

function blockLiveCalls(): void {
  vi.stubGlobal("fetch", blockedFetch);
  vi.stubEnv("ANTHROPIC_API_KEY", undefined);
}

// Once at import, so module-level code in test files is covered too, and
// again before each test in case a test restored the stubs.
blockLiveCalls();
beforeEach(blockLiveCalls);
