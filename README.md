# Central de Chamados & SLA

Aplicação web em **React + TypeScript** para gerenciamento de chamados técnicos, com criação de tickets, filtros por status e controle de fluxo de atendimento.

## Funcionalidades
- Cadastro de novos chamados (título, descrição e prioridade)
- Filtro dinâmico por status (`Todos`, `Aberto`, `Em Atendimento`, `Encerrado`)
- Progressão de status com atualização imutável de estado (`aberto → em_atendimento → encerrado`)
- Badges visuais de status e prioridade

## Tecnologias
- React
- TypeScript
- Vite
- CSS

## Como rodar localmente
```bash
npm install
npm run dev