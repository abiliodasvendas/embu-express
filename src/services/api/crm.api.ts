import { apiClient } from "./client";
import { CRM_API_ENDPOINTS } from "@/constants/crm.constants";
import { LeadTipo } from "@/types/enums";
import {
  EditarLeadPayload,
  FiltrosLeadPorTipo,
  LeadDetalhe,
  LeadPorTipo,
  LeadResumo,
  MudarStatusLeadPayload,
} from "@/types/crm";

export const crmApi = {
  async listarLeads<T extends LeadTipo>(tipo: T, filtros: FiltrosLeadPorTipo[T]) {
    const response = await apiClient.get<LeadPorTipo[T][]>(CRM_API_ENDPOINTS[tipo], { params: filtros });
    return response.data;
  },

  async resumo(tipo: LeadTipo) {
    const response = await apiClient.get<LeadResumo>(`${CRM_API_ENDPOINTS[tipo]}/resumo`);
    return response.data;
  },

  async detalhar<T extends LeadTipo>(tipo: T, id: string) {
    const response = await apiClient.get<LeadDetalhe<T>>(`${CRM_API_ENDPOINTS[tipo]}/${id}`);
    return response.data;
  },

  async mudarStatus<T extends LeadTipo>(tipo: T, id: string, payload: MudarStatusLeadPayload) {
    const response = await apiClient.patch<LeadPorTipo[T]>(`${CRM_API_ENDPOINTS[tipo]}/${id}/status`, payload);
    return response.data;
  },

  async editar<T extends LeadTipo>(tipo: T, id: string, payload: EditarLeadPayload) {
    const response = await apiClient.put<LeadPorTipo[T]>(`${CRM_API_ENDPOINTS[tipo]}/${id}`, payload);
    return response.data;
  },

  async adicionarNota(tipo: LeadTipo, id: string, texto: string) {
    await apiClient.post(`${CRM_API_ENDPOINTS[tipo]}/${id}/notas`, { texto });
  },
};
