import type { RunId } from "@t3tools/contracts";
import { CircleDashedIcon } from "lucide-react";
import { use } from "react";

import { cn } from "~/lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import { TimelineRowCtx } from "./timelineRowContext";

/** Marks a delegate's turn sent as WIP, which its parent never hears about. */
export function WipTurnMarker({
  runId,
  align,
}: {
  readonly runId: RunId | null;
  readonly align: "start" | "end";
}) {
  const { runs } = use(TimelineRowCtx);
  if (runId === null || !runs.some((run) => run.id === runId && run.wip === true)) return null;
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <div
            className={cn(
              "flex items-center gap-1 text-xs leading-none text-muted-foreground",
              align === "end" ? "me-1 justify-end" : "mt-1.5 justify-start",
            )}
          />
        }
      >
        <CircleDashedIcon aria-hidden="true" className="size-3" />
        WIP · not reported to parent
      </TooltipTrigger>
      <TooltipPopup side="top">Work in progress: not reported to the parent thread.</TooltipPopup>
    </Tooltip>
  );
}
