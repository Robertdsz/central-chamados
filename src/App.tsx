import { mockTickets } from "./data/mockTickets";
import { TicketCard } from "./components/TicketCard";
import { useState } from "react";

export function App() {
  const [statusFilter, setStatusFilter] = useState<string>("todos");

  const filteredTickets = mockTickets.filter((ticket) => {
    return statusFilter === "todos" || ticket.status === statusFilter;
  });
  
  return (
    <main>
      <h1>Central de Chamados</h1>

      <div className="filters">
        <button onClick={() => setStatusFilter("todos")}>Todos</button>
        <button onClick={() => setStatusFilter("aberto")}>Abertos</button>
        <button onClick={() => setStatusFilter("em_atendimento")}>Em Atendimento</button>
        <button onClick={() => setStatusFilter("encerrado")}>Encerrado</button>

      </div>
      <div className="ticket-list">
        {filteredTickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </main>
  );
}

export default App;