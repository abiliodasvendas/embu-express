import type { Tables } from "@/integrations/supabase/types";
import {
  LeadClienteStatus,
  LeadMotoboyStatus,
  LeadOrigem,
  LeadTipo,
  MotivoDescarteMotoboy,
  MotivoPerdaCliente,
  MotoPropriedade,
} from "./enums";

export interface UsuarioResumo {
  id: string;
  nome_completo: string;
}

export type LeadMotoboy = Tables<"leads_motoboys"> & { responsavel: UsuarioResumo | null };
export type LeadCliente = Tables<"leads_clientes"> & { responsavel: UsuarioResumo | null };
export type LeadHistorico = Tables<"leads_motoboys_historico"> & { usuario: UsuarioResumo | null };

export interface LeadPorTipo {
  [LeadTipo.MOTOBOY]: LeadMotoboy;
  [LeadTipo.CLIENTE]: LeadCliente;
}

export type LeadStatus = LeadMotoboyStatus | LeadClienteStatus;
export type LeadMotivo = MotivoDescarteMotoboy | MotivoPerdaCliente;

export interface LeadDetalhe<T extends LeadTipo> {
  lead: LeadPorTipo[T];
  historico: LeadHistorico[];
}

export interface LeadResumo {
  por_status: Record<string, number>;
  total: number;
}

export interface FiltrosLeadBase {
  busca?: string;
  responsavel_id?: string;
  origem?: LeadOrigem;
  data_inicio?: string;
  data_fim?: string;
  apenas_atrasados?: boolean;
}

export interface FiltrosLeadMotoboy extends FiltrosLeadBase {
  status?: LeadMotoboyStatus;
  cidade?: string;
  moto_propria?: MotoPropriedade;
  cnh_em_dia?: boolean;
}

export interface FiltrosLeadCliente extends FiltrosLeadBase {
  status?: LeadClienteStatus;
  segmento?: string;
}

export interface FiltrosLeadPorTipo {
  [LeadTipo.MOTOBOY]: FiltrosLeadMotoboy;
  [LeadTipo.CLIENTE]: FiltrosLeadCliente;
}

export interface MudarStatusLeadPayload {
  status: LeadStatus;
  motivo?: LeadMotivo;
  texto?: string;
}

export interface EditarLeadPayload {
  responsavel_id?: string | null;
  proximo_contato_em?: string | null;
}
