import type { Ticket } from "../types/ticket";

interface TicketCardProps {
    ticket: Ticket;
    onUpdateStatus: (
        id: number | string,
        newStatus: "aberto" | "em_atendimento" | "encerrado"
    ) => void;
}

export function TicketCard({ ticket, onUpdateStatus }: TicketCardProps) {
    return (
        <article className="ticket-card">
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <div className="ticket-meta">
                <span className={`badge st atus-${ticket.status}`}>{ticket.status.replace("_", " ")}</span>
                <span className={`badge priority-${ticket.priority}`}>{ticket.priority}</span>
                {ticket.status === "aberto" && (
                    <button onClick={() => onUpdateStatus(ticket.id, "em_atendimento")}>
                        Iniciar Atendimento
                    </button>
                )}
                {ticket.status === "em_atendimento" && (
                    <button onClick={() => onUpdateStatus(ticket.id, "encerrado")}>
                        Encerrar Chamado
                    </button>
                )}
            </div>
        </article>
    )
};