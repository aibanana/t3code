import type {
  OrchestrationV2ConversationMessage,
  OrchestrationV2TurnItem,
} from "@t3tools/contracts";

export type NotificationTurnItem = Extract<OrchestrationV2TurnItem, { type: "notification" }>;

/** The message T3 put into the thread for this notice: what the agent actually read. */
export function findNotificationMessage(
  messages: ReadonlyArray<OrchestrationV2ConversationMessage> | undefined,
  item: NotificationTurnItem,
): OrchestrationV2ConversationMessage | null {
  if (messages === undefined) return null;
  const source = item.source;
  return (
    messages.find((message) => {
      if (message.role !== "user") return false;
      if (source.kind === "delegated_task") {
        return (
          message.delegatedCompletion?.taskIds.some((taskId) => source.taskIds.includes(taskId)) ??
          false
        );
      }
      return message.runId === item.runId && message.notification?.summary === item.summary;
    }) ?? null
  );
}

/** One wake can report several tasks; its text shows once, under the last task it names. */
export function notificationOwnsMessage(
  item: NotificationTurnItem,
  message: OrchestrationV2ConversationMessage,
): boolean {
  const taskIds = message.delegatedCompletion?.taskIds;
  if (item.source.kind !== "delegated_task" || taskIds === undefined) return true;
  const last = taskIds.at(-1);
  return last !== undefined && item.source.taskIds.includes(last);
}
