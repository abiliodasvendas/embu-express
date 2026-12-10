import {
  LEAD_CLIENTE_COLUNAS_KANBAN,
  LEAD_CLIENTE_FUNIL,
  LEAD_CLIENTE_STATUS_ENCERRAMENTO_COM_MOTIVO,
  LEAD_MOTOBOY_COLUNAS_KANBAN,
  LEAD_MOTOBOY_FUNIL,
  LEAD_MOTOBOY_STATUS_ENCERRAMENTO_COM_MOTIVO,
  LEAD_STATUS_BADGE_CLASSES,
  TELEFONE_DDI_BRASIL,
  WHATSAPP_URL_BASE,
} from "@/constants/crm.constants";
import { PERMISSIONS, PermissionKey } from "@/constants/permissions.enum";
import {
  ENTREGAS_DIA_LABELS,
  LEAD_CLIENTE_STATUS_LABELS,
  LEAD_MOTOBOY_STATUS_LABELS,
  LeadTipo,
  MOTIVO_DESCARTE_MOTOBOY_LABELS,
  MOTIVO_PERDA_CLIENTE_LABELS,
  SEGMENTO_CLIENTE_LABELS,
} from "@/types/enums";
import { LeadCliente, LeadMotoboy, LeadStatus } from "@/types/crm";

export type LeadQualquer = LeadMotoboy | LeadCliente;

export interface LeadTipoConfig {
  funil: readonly LeadStatus[];
  colunasKanban: readonly LeadStatus[];
  statusLabels: Readonly<Record<string, string>>;
  statusComMotivo: LeadStatus;
  motivoLabels: Readonly<Record<string, string>>;
  permissaoEditar: PermissionKey;
  permissaoVer: PermissionKey;
  nomeSingular: string;
  /** Cliente tem follow-up agendado; motoboy é banco de talentos e não usa. */
  usaProximoContato: boolean;
}

export const LEAD_TIPO_CONFIG: Record<LeadTipo, LeadTipoConfig> = {
  [LeadTipo.MOTOBOY]: {
    funil: LEAD_MOTOBOY_FUNIL,
    colunasKanban: LEAD_MOTOBOY_COLUNAS_KANBAN,
    statusLabels: LEAD_MOTOBOY_STATUS_LABELS,
    statusComMotivo: LEAD_MOTOBOY_STATUS_ENCERRAMENTO_COM_MOTIVO,
    motivoLabels: MOTIVO_DESCARTE_MOTOBOY_LABELS,
    permissaoEditar: PERMISSIONS.CRM_MOTOBOYS.EDITAR,
    permissaoVer: PERMISSIONS.CRM_MOTOBOYS.VER,
    nomeSingular: "motoboy",
    usaProximoContato: false,
  },
  [LeadTipo.CLIENTE]: {
    funil: LEAD_CLIENTE_FUNIL,
    colunasKanban: LEAD_CLIENTE_COLUNAS_KANBAN,
    statusLabels: LEAD_CLIENTE_STATUS_LABELS,
    statusComMotivo: LEAD_CLIENTE_STATUS_ENCERRAMENTO_COM_MOTIVO,
    motivoLabels: MOTIVO_PERDA_CLIENTE_LABELS,
    permissaoEditar: PERMISSIONS.CRM_CLIENTES.EDITAR,
    permissaoVer: PERMISSIONS.CRM_CLIENTES.VER,
    nomeSingular: "cliente",
    usaProximoContato: true,
  },
};

export function motivoDoLead(lead: LeadQualquer): string | null {
  return "motivo_descarte" in lead ? lead.motivo_descarte : lead.motivo_perda;
}

export function linkWhatsApp(telefoneNormalizado: string): string {
  const numero = telefoneNormalizado.startsWith(TELEFONE_DDI_BRASIL)
    ? telefoneNormalizado
    : `${TELEFONE_DDI_BRASIL}${telefoneNormalizado}`;
  return `${WHATSAPP_URL_BASE}${numero}`;
}

export function contatoAtrasado(proximoContatoEm: string | null, agora: Date = new Date()): boolean {
  return !!proximoContatoEm && new Date(proximoContatoEm) < agora;
}

export function agruparLeadsPorStatus<L extends LeadQualquer>(leads: L[], funil: readonly LeadStatus[]): Record<string, L[]> {
  const grupos: Record<string, L[]> = Object.fromEntries(funil.map((status) => [status, [] as L[]]));
  leads.forEach((lead) => grupos[lead.status]?.push(lead));
  return grupos;
}

function rotuloDeLista<T extends string>(rotulos: Record<T, string>, valor: string | null): string | null {
  if (!valor) return null;
  return rotulos[valor as T] ?? valor;
}

// Leads importados das planilhas podem ter texto livre; nesse caso o valor original é exibido.
export function rotuloSegmento(segmento: string | null): string | null {
  return rotuloDeLista(SEGMENTO_CLIENTE_LABELS, segmento);
}

export function rotuloEntregasDia(entregasDia: string | null): string | null {
  return rotuloDeLista(ENTREGAS_DIA_LABELS, entregasDia);
}

export function rotuloSimNao(valor: boolean | null): string {
  if (valor === null) return "-";
  return valor ? "Sim" : "Não";
}

export function paraInputDataHora(iso: string | null): string {
  if (!iso) return "";
  const data = new Date(iso);
  const deslocamento = data.getTimezoneOffset() * 60_000;
  return new Date(data.getTime() - deslocamento).toISOString().slice(0, 16);
}

export function deInputDataHora(valor: string): string | null {
  return valor ? new Date(valor).toISOString() : null;
}

export function rotuloStatus(config: LeadTipoConfig, status: string): string {
  return config.statusLabels[status] ?? status;
}

export function rotuloMotivo(config: LeadTipoConfig, motivo: string | null): string | null {
  if (!motivo) return null;
  return config.motivoLabels[motivo] ?? motivo;
}

export function classeStatusLead(status: string): string {
  return (
    LEAD_STATUS_BADGE_CLASSES[status as LeadStatus] ??
    "bg-muted text-foreground border-border"
  );
}

/** Título do lead: cliente mostra "Empresa • Contato"; motoboy, só o nome. */
export function tituloLead(lead: LeadQualquer): string {
  return "empresa" in lead && lead.empresa ? `${lead.empresa} • ${lead.nome}` : lead.nome;
}
