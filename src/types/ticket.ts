export interface Ticket {
    id: number | string;
    title: string;
    description: string;
    status: "aberto" | "em_atendimento" | "encerrado";
    priority: "baixa" | "media" | "alta";
    slaHours: number;
    openedAt: string;
    closedAt: string | null;
}