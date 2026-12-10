import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { crmApi } from "@/services/api/crm.api";
import { CRM_QUERY_KEYS, CRM_RESUMO_REFETCH_MS } from "@/constants/crm.constants";
import { LeadTipo } from "@/types/enums";
import { FiltrosLeadPorTipo } from "@/types/crm";

export function useLeads<T extends LeadTipo>(tipo: T, filtros: FiltrosLeadPorTipo[T]) {
  return useQuery({
    queryKey: [CRM_QUERY_KEYS.LEADS, tipo, filtros],
    queryFn: () => crmApi.listarLeads(tipo, filtros),
    placeholderData: keepPreviousData,
    refetchOnMount: true,
  });
}

export function useLeadDetalhe<T extends LeadTipo>(tipo: T, id: string) {
  return useQuery({
    queryKey: [CRM_QUERY_KEYS.LEAD, tipo, id],
    queryFn: () => crmApi.detalhar(tipo, id),
    enabled: !!id,
    staleTime: 0,
    refetchOnMount: "always",
  });
}

export function useLeadsResumo(tipo: LeadTipo, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: [CRM_QUERY_KEYS.RESUMO, tipo],
    queryFn: () => crmApi.resumo(tipo),
    enabled: options?.enabled ?? true,
    refetchInterval: CRM_RESUMO_REFETCH_MS,
  });
}
