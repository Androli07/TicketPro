import type { TicketPriority } from "../types/ticket";
import { priorityLabels } from "../constants/labels";

const priorityStyles: Record<TicketPriority, string> = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-gray-100 text-gray-600",
};

interface PrioritySylesProps {
  priority: TicketPriority;
}

export function PriorityBadge({ priority }: PrioritySylesProps) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs inline-block font-medium ${priorityStyles[priority]}`}
    >
      {priorityLabels[priority]}
    </span>
  );
}
