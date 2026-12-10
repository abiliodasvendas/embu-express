import { useEffect } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { crmApi } from "@/services/api/crm.api";
import { CRM_QUERY_KEYS, CRM_RESUMO_REFETCH_MS } from "@/constants/crm.constants";
import { LeadTipo } from "@/types/enums";
import { FiltrosLeadPorTipo } from "@/types/crm";

export function useLeads<T extends LeadTipo>(tipo: T, filtros: FiltrosLeadPorTipo[T]) {
  const queryClient = useQueryClient();
  const { data: resumo } = useLeadsResumo(tipo);
  const assinaturaResumo = resumo ? JSON.stringify(resumo) : null;

  // O resumo (contador do menu) é consultado periodicamente; quando ele muda, a lista também precisa ser recarregada.
  useEffect(() => {
    if (assinaturaResumo) queryClient.invalidateQueries({ queryKey: [CRM_QUERY_KEYS.LEADS, tipo] });
  }, [assinaturaResumo, queryClient, tipo]);

  return useQuery({
    queryKey: [CRM_QUERY_KEYS.LEADS, tipo, filtros],
    queryFn: () => crmApi.listarLeads(tipo, filtros),
    placeholderData: keepPreviousData,
    refetchOnMount: "always",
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
