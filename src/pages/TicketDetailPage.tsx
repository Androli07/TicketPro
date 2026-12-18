import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getTicketMessages, getAgents, getTicket } from "../api/ticketsApi";
import type { Ticket, Message, Agent } from "../types/ticket";
import { StatusBadge } from "../components/StatusBadge";
import { PriorityBadge } from "../components/PriorityBadge";
import { MessageBubble } from "../components/MessageBubble";

export function TicketDetailPage() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { id } = useParams();

  useEffect(() => {
    async function loadTicketDetail() {
      if (!id) {
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const [ticketData, messagesData, agentsData] = await Promise.all([
          getTicket(id),
          getTicketMessages(id),
          getAgents(),
        ]);
        setTicket(ticketData);
        setMessages(messagesData);
        setAgents(agentsData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Ocurrió un error inesperado",
        );
      } finally {
        setIsLoading(false);
      }
    }
    loadTicketDetail();
  }, [id]);

  if (isLoading) {
    return <p className="p-6">Cargando ticket...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  if (!ticket) {
    return <p className="p-6">Ticket not found</p>;
  }

  const assignedAgent = agents.find(
    (agent) => agent.id === ticket.assignedAgentId,
  );

  return (
    <main className="mx-auto max-w-4xl p-6">
      <Link
        to="/"
        className="mb-4 inline-block text-sm text-blue-600 hover:underline"
      >
        ← Back to tickets
      </Link>

      <header className="mb-6 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold">{ticket.subject}</h1>
          <div className="flex items-center gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <p className="mt-2 text-sm text-gray-600">
          Client: {ticket.client.name} ({ticket.client.email})
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Assigned to:{" "}
          {assignedAgent
            ? `${assignedAgent.name} ${assignedAgent.lastName}`
            : "Unassigned"}
        </p>
      </header>

      <section className="mb-6 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-2 font-semibold">Description</h2>
        <p className="text-gray-700">{ticket.description}</p>
      </section>

      <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">Conversation ({messages.length})</h2>

        {messages.length === 0 ? (
          <p className="text-sm text-gray-500">No messages yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((message) => {
              const author = agents.find(
                (agent) => agent.id === message.agentId,
              );
              const authorName =
                message.authorType === "agent" && author
                  ? `${author.name} ${author.lastName}`
                  : ticket.client.name;

              return (
                <MessageBubble
                  key={message.id}
                  message={message}
                  authorName={authorName}
                />
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
