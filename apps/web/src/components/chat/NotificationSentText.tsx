import { useAtomValue } from "@effect/atom-react";
import { scopeThreadRef } from "@t3tools/client-runtime/environment";
import { ChevronRightIcon } from "lucide-react";
import { use, useState } from "react";

import { cn } from "~/lib/utils";
import { environmentThreadDetails } from "../../state/threads";
import { useTranscriptMode } from "../../transcriptModeStore";
import { InlineButton } from "../ui/button";
import {
  findNotificationMessage,
  notificationOwnsMessage,
  type NotificationTurnItem,
} from "./notificationSentText.logic";
import { TimelineRowCtx } from "./timelineRowContext";

/** Shows the exact text a notice put into the thread. Transcript mode opens it. */
export function NotificationSentText({ item }: { item: NotificationTurnItem }) {
  const ctx = use(TimelineRowCtx);
  const transcript = useTranscriptMode(ctx.routeThreadKey);
  const [openOverride, setOpenOverride] = useState<boolean | null>(null);
  const message = useAtomValue(
    environmentThreadDetails.threadAtom(
      scopeThreadRef(ctx.activeThreadEnvironmentId, item.threadId),
    ),
    (thread) => findNotificationMessage(thread?.projection.messages, item),
  );
  if (message !== null && !notificationOwnsMessage(item, message)) return null;
  const open = openOverride ?? transcript;
  const taskCount = message?.delegatedCompletion?.taskIds.length ?? 1;
  return (
    <div className="ms-7 pb-1 text-xs">
      <InlineButton tone="muted" aria-expanded={open} onClick={() => setOpenOverride(!open)}>
        <ChevronRightIcon
          aria-hidden
          className={cn("size-3 transition-transform", open && "rotate-90")}
        />
        Sent to this thread{taskCount > 1 ? ` (covers ${taskCount} tasks)` : ""}
      </InlineButton>
      {open ? (
        <div className="mt-1 whitespace-pre-wrap break-words text-xs text-muted-foreground select-text">
          {message?.text ?? "Text not loaded."}
        </div>
      ) : null}
    </div>
  );
}
