import type { OrchestrationV2ProviderThread, ThreadId } from "@t3tools/contracts";

/**
 * The Claude Code session a thread's own conversation runs in, for resuming it in the CLI.
 * Prefers the thread's active provider thread; subagent conversations never count.
 */
export function claudeResumeSessionId(input: {
  readonly threadId: ThreadId;
  readonly activeProviderThreadId: string | null;
  readonly providerThreads: ReadonlyArray<OrchestrationV2ProviderThread>;
}): string | null {
  const own = input.providerThreads.filter(
    (thread) =>
      thread.driver === "claudeAgent" &&
      thread.appThreadId === input.threadId &&
      thread.ownerNodeId === null &&
      thread.nativeThreadRef !== null,
  );
  const active = own.find((thread) => thread.id === input.activeProviderThreadId);
  const latest = own.toSorted((a, b) => (b.lastRunOrdinal ?? 0) - (a.lastRunOrdinal ?? 0))[0];
  return (active ?? latest)?.nativeThreadRef?.nativeId ?? null;
}

/** A shell command that opens the session in the Claude CLI from the thread's folder. */
export function claudeResumeCommand(folder: string, sessionId: string): string {
  return `cd '${folder.replaceAll("'", "'\\''")}' && claude --resume ${sessionId}`;
}
