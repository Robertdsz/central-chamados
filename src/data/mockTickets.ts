import type { Ticket } from "../types/ticket";

export const mockTickets: Ticket[] = [
    {
        id: 1,
        title: "Erro na conciliação de vendas da adquirente",
        description: "Lote de vendas do dia anterior não aparece no painel financeiro",
        status: "aberto",
        priority: "alta",
        slaHours: 4,
        openedAt: "2026-12-13T10:00:00Z",
        closedAt: null,
    },
    {
        id: 2,
        title: "Erro ao receber arquivos da adquirente Cielo",
        description: "Paramos de receber os arquivos de venda a partir do dia 15 de Outubro",
        status: "em_atendimento",
        priority: "alta",
        slaHours: 2,
        openedAt: "2026-12-15T16:00:00Z",
        closedAt: null,
    },
    {
        id: 3,
        title: "Erro no cadastro de estabelecimento",
        description: "Não foi possível fazer cadastro de estabelecimento, pois CNPJ está bloqueado",
        status: "encerrado",
        priority: "media",
        slaHours: 6,
        openedAt: "2026-12-10T09:15:29Z",
        closedAt: "2026-12-10T14:30:00Z",
    },
];