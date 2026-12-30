import { statusLabels } from "../constants/labels";
import type { Agent, Ticket, TicketStatus, TicketUpdate } from "../types/ticket";

interface TicketActionsProps {
  ticket: Ticket;
  agents: Agent[];
  isSaving: boolean;
  onChange: (changes: TicketUpdate) => void;
}

// Object.keys devuelve string[], por eso le indicamos a TypeScript que son TicketStatus.
const statuses = Object.keys(statusLabels) as TicketStatus[];

export function TicketActions({
  ticket,
  agents,
  isSaving,
  onChange,
}: TicketActionsProps) {
  return (
    <div className="mt-4 flex flex-wrap items-end gap-4 border-t border-gray-200 pt-4">
      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium text-gray-700">Status</span>
        <select
          value={ticket.status}
          disabled={isSaving}
          onChange={(event) =>
            onChange({ status: event.target.value as TicketStatus })
          }
          className="rounded-lg border border-gray-300 bg-white px-3 py-2"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm">
        <span className="font-medium text-gray-700">Assigned agent</span>
        <select
          // Un <select> no acepta null como valor, así que usamos "" para "sin agente".
          value={ticket.assignedAgentId ?? ""}
          disabled={isSaving}
          onChange={(event) =>
            onChange({ assignedAgentId: event.target.value || null })
          }
          className="rounded-lg border border-gray-300 bg-white px-3 py-2"
        >
          <option value="">Unassigned</option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name} {agent.lastName}
            </option>
          ))}
        </select>
      </label>

      {isSaving && <span className="pb-2 text-sm text-gray-500">Saving...</span>}
    </div>
  );
}
