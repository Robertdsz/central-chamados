import type { Ticket } from "../types/ticket";

interface TicketCardProps {
    ticket: Ticket;
}

export function TicketCard({ ticket }: TicketCardProps) {
    return (
        <article className="ticket-card">
            <h3>{ticket.title}</h3>
            <p>{ticket.description}</p>
            <div>
                <span>{ticket.status}</span>
                <span>{ticket.priority}</span>
            </div>
        </article>
    )
};