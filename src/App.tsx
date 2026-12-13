import { mockTickets } from "./data/mockTickets";
import { TicketCard } from "./components/TicketCard";


export function App() {
  return (
    <main>
      <h1>Central de Chamados</h1>

      <div className="ticket-list">
        {mockTickets.map((ticket) => (
          <TicketCard key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </main>
  );
}

export default App;