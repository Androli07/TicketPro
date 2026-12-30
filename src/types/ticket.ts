export type AgentRole = "agent" | "admin";
export type AgentStatus = "online" | "offline" | "away" | "busy";
export type TicketPriority = "high" | "medium" | "low";
export type TicketStatus =
  | "unattended"
  | "in_progress"
  | "pending"
  | "solved"
  | "archived";

export type MessageAuthor = "client" | "agent";

export interface Client {
  name: string;
  email: string;
}

export interface Agent {
  id: string;
  name: string;
  lastName: string;
  email: string;
  role: AgentRole;
  status: AgentStatus;
}

export interface Ticket {
  id: string;
  status: TicketStatus;
  priority: TicketPriority;
  subject: string;
  description: string;
  client: Client;
  assignedAgentId: Agent["id"] | null;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  ticketId: Ticket["id"];
  authorType: MessageAuthor;
  agentId: Agent["id"] | null;
  content: string;
  createdAt: string;
}

// Datos que el frontend envía para crear un mensaje.
// Pick toma solo algunas propiedades de Message: el id y la fecha los genera el servidor.
export type NewMessage = Pick<Message, "authorType" | "agentId" | "content">;

// Cambios permitidos sobre un ticket. Partial las vuelve todas opcionales,
// así podemos enviar solo lo que cambió (por ejemplo, solo el status).
export type TicketUpdate = Partial<
  Pick<Ticket, "status" | "priority" | "assignedAgentId">
>;
