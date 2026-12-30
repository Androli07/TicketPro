import { http, HttpResponse, delay } from "msw";
import { agents, tickets, messages } from "./data";
import type { Message, NewMessage, TicketUpdate } from "../types/ticket";

export const handlers = [
  http.get("/api/tickets", async () => {
    await delay(800);
    return HttpResponse.json(tickets);
  }),
  http.get("/api/agents", async () => {
    await delay(800);
    return HttpResponse.json(agents);
  }),
  http.get("/api/tickets/:id", async ({ params }) => {
    await delay(800);
    const ticket = tickets.find((t) => t.id === params.id);

    if (!ticket) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(ticket);
  }),
  http.get("/api/tickets/:id/messages", async ({ params }) => {
    await delay(800);
    const ticketMessages = messages.filter((m) => m.ticketId === params.id);

    return HttpResponse.json(ticketMessages);
  }),
  http.post("/api/tickets/:id/messages", async ({ params, request }) => {
    await delay(500);
    const ticket = tickets.find((t) => t.id === params.id);

    if (!ticket) {
      return new HttpResponse(null, { status: 404 });
    }

    // request.json() lee el cuerpo que envió el frontend con fetch.
    const body = (await request.json()) as NewMessage;

    if (!body.content?.trim()) {
      return HttpResponse.json(
        { error: "Message content is required" },
        { status: 400 },
      );
    }

    const newMessage: Message = {
      id: crypto.randomUUID(),
      ticketId: ticket.id,
      authorType: body.authorType,
      agentId: body.agentId,
      content: body.content.trim(),
      createdAt: new Date().toISOString(),
    };

    // Guardamos en memoria: se pierde al recargar la página.
    messages.push(newMessage);
    ticket.updatedAt = newMessage.createdAt;

    // 201 Created: el código estándar cuando se crea un recurso nuevo.
    return HttpResponse.json(newMessage, { status: 201 });
  }),
  http.patch("/api/tickets/:id", async ({ params, request }) => {
    await delay(500);
    const ticket = tickets.find((t) => t.id === params.id);

    if (!ticket) {
      return new HttpResponse(null, { status: 404 });
    }

    const changes = (await request.json()) as TicketUpdate;

    // Object.assign copia las propiedades de "changes" dentro de "ticket".
    Object.assign(ticket, changes, { updatedAt: new Date().toISOString() });

    return HttpResponse.json(ticket);
  }),
];
