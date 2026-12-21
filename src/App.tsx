import "./App.css";
import { mockTickets } from "./data/mockTickets";
import { TicketCard } from "./components/TicketCard";
import { useState } from "react";
import type { Ticket } from "./types/ticket";


export function App() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [priority, setPriority] = useState<"baixa" | "media" | "alta">("media");

  const [statusFilter, setStatusFilter] = useState<string>("todos");

  const filteredTickets = tickets.filter((ticket) => {
    return statusFilter === "todos" || ticket.status === statusFilter;
  });

  function handleCreateTicket(event: React.FormEvent) {
    event.preventDefault();

    const newTicket: Ticket = {
      id: Date.now(),
      title,
      description,
      status: "aberto",
      priority,
      slaHours: 4,
      openedAt: new Date().toISOString(),
      closedAt: null,
    };

    setTickets([newTicket, ...tickets]);
    setTitle("");
    setDescription("");
  }
  function handleUpdateStatus(
    id: number | string,
    newStatus: "aberto" | "em_atendimento" | "encerrado"
  ) {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === id) {
        return {
          ...ticket,
          status: newStatus,
          closedAt: newStatus === "encerrado" ? new Date().toISOString() : null,
        };
      }
      return ticket;
    });
    setTickets(updatedTickets);
  }

  return (
    <main>
      <h1>Central de Chamados</h1>

      <form onSubmit={handleCreateTicket}>
        <input type="text"
          placeholder="Título do chamado"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input type="text"
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <select value={priority}
          onChange={(e) => setPriority(e.target.value as "baixa" | "media" | "alta")}
        >
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
        </select>
        <button type="submit">Abrir Chamado</button>
      </form>

      <div className="filters">
        <button onClick={() => setStatusFilter("todos")}>Todos</button>
        <button onClick={() => setStatusFilter("aberto")}>Abertos</button>
        <button onClick={() => setStatusFilter("em_atendimento")}>Em Atendimento</button>
        <button onClick={() => setStatusFilter("encerrado")}>Encerrado</button>

      </div>
      <div className="ticket-list">
        {filteredTickets.map((ticket) => (
          <TicketCard key={ticket.id}
            ticket={ticket}
            onUpdateStatus={handleUpdateStatus}
          />
        ))}
      </div>
    </main>
  );
}

export default App;