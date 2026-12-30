import type { TicketPriority, TicketStatus } from "../types/ticket";

// Textos legibles para el usuario. Viven aquí (y no dentro de los badges)
// porque los usan varios componentes: StatusBadge, PriorityBadge y TicketActions.
export const statusLabels: Record<TicketStatus, string> = {
  unattended: "Unattended",
  in_progress: "In progress",
  pending: "Pending",
  solved: "Solved",
  archived: "Archived",
};

export const priorityLabels: Record<TicketPriority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};
