import type { OrchestrationV2ProviderThread, ThreadId } from "@t3tools/contracts";
import { describe, expect, it } from "vite-plus/test";

import { claudeResumeCommand, claudeResumeSessionId } from "./threadDetailsSession";

const threadId = "thread-1" as ThreadId;
const providerThread = (fields: Partial<OrchestrationV2ProviderThread>) =>
  ({
    id: "provider-thread-1",
    driver: "claudeAgent",
    appThreadId: threadId,
    ownerNodeId: null,
    nativeThreadRef: { driver: "claudeAgent", nativeId: "session-1", strength: "strong" },
    lastRunOrdinal: 1,
    ...fields,
  }) as unknown as OrchestrationV2ProviderThread;

describe("claudeResumeSessionId", () => {
  it("picks the thread's own Claude session, preferring the active one", () => {
    const older = providerThread({ id: "older" as never, lastRunOrdinal: 1 });
    const newer = providerThread({
      id: "newer" as never,
      lastRunOrdinal: 5,
      nativeThreadRef: {
        driver: "claudeAgent",
        nativeId: "session-2",
        strength: "strong",
      } as never,
    });
    const subagent = providerThread({
      id: "subagent" as never,
      ownerNodeId: "node-1" as never,
      lastRunOrdinal: 9,
      nativeThreadRef: { driver: "claudeAgent", nativeId: "sub", strength: "strong" } as never,
    });
    const codex = providerThread({
      id: "codex" as never,
      driver: "codex" as never,
      lastRunOrdinal: 9,
    });
    const providerThreads = [older, newer, subagent, codex];

    expect(claudeResumeSessionId({ threadId, activeProviderThreadId: null, providerThreads })).toBe(
      "session-2",
    );
    expect(
      claudeResumeSessionId({ threadId, activeProviderThreadId: "older", providerThreads }),
    ).toBe("session-1");
  });

  it("has no session before the first Claude turn", () => {
    const unstarted = providerThread({ nativeThreadRef: null });
    expect(
      claudeResumeSessionId({
        threadId,
        activeProviderThreadId: null,
        providerThreads: [unstarted],
      }),
    ).toBeNull();
  });
});

describe("claudeResumeCommand", () => {
  it("quotes the folder for the shell", () => {
    expect(claudeResumeCommand("/Users/me/it's here", "abc")).toBe(
      "cd '/Users/me/it'\\''s here' && claude --resume abc",
    );
  });
});
