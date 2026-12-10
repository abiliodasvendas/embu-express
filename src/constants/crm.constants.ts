import { LeadClienteStatus, LeadMotoboyStatus, LeadTipo } from "@/types/enums";

export const CRM_API_ENDPOINTS: Record<LeadTipo, string> = {
  [LeadTipo.MOTOBOY]: "/crm/motoboys",
  [LeadTipo.CLIENTE]: "/crm/clientes",
};

export const CRM_QUERY_KEYS = {
  LEADS: "crm-leads",
  LEAD: "crm-lead",
  RESUMO: "crm-resumo",
} as const;

export const CRM_RESUMO_REFETCH_MS = 60_000;

export const LEAD_MOTOBOY_STATUS_ENCERRAMENTO_COM_MOTIVO = LeadMotoboyStatus.DESCARTADO;
export const LEAD_CLIENTE_STATUS_ENCERRAMENTO_COM_MOTIVO = LeadClienteStatus.PERDIDO;

export const LEAD_MOTOBOY_FUNIL: readonly LeadMotoboyStatus[] = [
  LeadMotoboyStatus.NOVO,
  LeadMotoboyStatus.EM_CONTATO,
  LeadMotoboyStatus.ENTREVISTA_DOCUMENTOS,
  LeadMotoboyStatus.CONTRATADO,
  LeadMotoboyStatus.BANCO_TALENTOS,
  LeadMotoboyStatus.DESCARTADO,
];

export const LEAD_MOTOBOY_COLUNAS_KANBAN: readonly LeadMotoboyStatus[] = LEAD_MOTOBOY_FUNIL.filter(
  (status) => status !== LeadMotoboyStatus.BANCO_TALENTOS
);

export const LEAD_CLIENTE_FUNIL: readonly LeadClienteStatus[] = [
  LeadClienteStatus.NOVO,
  LeadClienteStatus.EM_CONTATO,
  LeadClienteStatus.PROPOSTA_ENVIADA,
  LeadClienteStatus.NEGOCIACAO,
  LeadClienteStatus.FECHADO,
  LeadClienteStatus.PERDIDO,
  LeadClienteStatus.ARQUIVADO,
];

export const LEAD_CLIENTE_COLUNAS_KANBAN: readonly LeadClienteStatus[] = LEAD_CLIENTE_FUNIL.filter(
  (status) => status !== LeadClienteStatus.ARQUIVADO
);

export const WHATSAPP_URL_BASE = "https://wa.me/";
export const TELEFONE_DDI_BRASIL = "55";

export enum LeadVisao {
  KANBAN = "KANBAN",
  LISTA = "LISTA",
}

export const CRM_BUSCA_DEBOUNCE_MS = 300;

export const LEAD_STATUS_BADGE_CLASSES: Readonly<Record<string, string>> = {
  [LeadMotoboyStatus.NOVO]: "bg-sky-50 text-sky-700 border-sky-200/70",
  [LeadMotoboyStatus.EM_CONTATO]: "bg-amber-50 text-amber-700 border-amber-200/70",
  [LeadMotoboyStatus.ENTREVISTA_DOCUMENTOS]: "bg-violet-50 text-violet-700 border-violet-200/70",
  [LeadMotoboyStatus.BANCO_TALENTOS]: "bg-teal-50 text-teal-700 border-teal-200/70",
  [LeadMotoboyStatus.CONTRATADO]: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  [LeadMotoboyStatus.DESCARTADO]: "bg-rose-50 text-rose-700 border-rose-200/70",
  [LeadClienteStatus.PROPOSTA_ENVIADA]: "bg-violet-50 text-violet-700 border-violet-200/70",
  [LeadClienteStatus.NEGOCIACAO]: "bg-teal-50 text-teal-700 border-teal-200/70",
  [LeadClienteStatus.FECHADO]: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  [LeadClienteStatus.PERDIDO]: "bg-rose-50 text-rose-700 border-rose-200/70",
  [LeadClienteStatus.ARQUIVADO]: "bg-slate-50 text-slate-600 border-slate-200/70",
};
