import { Mail, Calendar, MessageSquare } from "lucide-react";
import { embedded } from "@clawnify/app/client";
import { useCrm } from "../context";
import { cn } from "../lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

const ITEMS = [
  { key: "email", label: "Gmail", icon: Mail },
  { key: "meeting", label: "Google Calendar", icon: Calendar },
  { key: "slack", label: "Slack", icon: MessageSquare },
] as const;

// Integration health as one pill: an icon per connection, lit when wired in
// Clawnify and dimmed when not, then a green dot once all are connected (no
// warning colour when one is missing: its dimmed icon says so). Read-only: connecting happens in the Clawnify dashboard. Inside
// the dashboard it draws nothing, because the dashboard's own top bar shows
// the app's integrations in the same kind of pill.
export function ConnectionsIndicator() {
  const { connections } = useCrm();
  if (embedded) return null;
  const missing = ITEMS.filter(({ key }) => !connections[key]);
  const summary =
    missing.length === 0
      ? "All integrations connected"
      : `Not connected: ${missing.map((m) => m.label).join(", ")}. Connect in Clawnify`;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          role="img"
          aria-label={summary}
          className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border px-2.5"
        >
          {ITEMS.map(({ key, icon: Icon }) => (
            <Icon key={key} className={cn("size-3.5", connections[key] ? "text-foreground" : "text-muted-foreground opacity-50")} />
          ))}
          {missing.length === 0 && <span aria-hidden className="size-1.5 rounded-full bg-success-solid" />}
        </span>
      </TooltipTrigger>
      <TooltipContent>{summary}</TooltipContent>
    </Tooltip>
  );
}
