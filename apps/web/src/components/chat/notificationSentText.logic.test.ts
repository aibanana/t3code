import type { OrchestrationV2ConversationMessage } from "@t3tools/contracts";
import { describe, expect, it } from "vite-plus/test";

import {
  findNotificationMessage,
  notificationOwnsMessage,
  type NotificationTurnItem,
} from "./notificationSentText.logic";

const message = (fields: Partial<OrchestrationV2ConversationMessage>) =>
  ({
    id: "message",
    threadId: "parent",
    runId: "run-2",
    role: "user",
    text: "",
    attachments: [],
    streaming: false,
    ...fields,
  }) as unknown as OrchestrationV2ConversationMessage;

const notice = (fields: Partial<NotificationTurnItem>) =>
  ({
    type: "notification",
    threadId: "parent",
    runId: "run-2",
    summary: "Background command finished",
    outcome: "completed",
    source: { kind: "command" },
    ...fields,
  }) as unknown as NotificationTurnItem;

describe("findNotificationMessage", () => {
  it("finds a delegate's report by task and shows a batch under its last task only", () => {
    const batch = message({
      text: "Delegated task a [completed]: done\nDelegated task b [completed]: done",
      delegatedCompletion: { taskIds: ["task-a", "task-b"] } as never,
    });
    const messages = [message({ id: "typed" as never, text: "hi" }), batch];
    const first = notice({ source: { kind: "delegated_task", taskIds: ["task-a"] } as never });
    const last = notice({ source: { kind: "delegated_task", taskIds: ["task-b"] } as never });

    expect(findNotificationMessage(messages, first)).toBe(batch);
    expect(findNotificationMessage(messages, last)).toBe(batch);
    expect(notificationOwnsMessage(first, batch)).toBe(false);
    expect(notificationOwnsMessage(last, batch)).toBe(true);
  });

  it("matches other notices by run and summary, and reports text that is not loaded", () => {
    const sent = message({
      text: "Background command finished (exit code 0)",
      notification: { summary: "Background command finished" } as never,
    });
    const other = message({
      runId: "run-3" as never,
      notification: { summary: "Background command finished" } as never,
    });

    expect(findNotificationMessage([other, sent], notice({}))).toBe(sent);
    expect(findNotificationMessage([other], notice({}))).toBeNull();
    expect(findNotificationMessage(undefined, notice({}))).toBeNull();
  });
});
