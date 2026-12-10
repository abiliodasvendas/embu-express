import { useEffect, useMemo, useState } from "react";
import { useLayout } from "@/contexts/LayoutContext";
import { useLeads } from "@/hooks/api/useLeads";
import { useMudarStatusLead } from "@/hooks/api/useLeadMutations";
import { usePermissions } from "@/hooks/business/usePermissions";
import { useDebounce } from "@/hooks/ui/useDebounce";
import { LEAD_TIPO_CONFIG, LeadQualquer, agruparLeadsPorStatus } from "@/hooks/business/leadCrmHelper";
import { CRM_BUSCA_DEBOUNCE_MS, LeadVisao } from "@/constants/crm.constants";
import { LeadTipo } from "@/types/enums";
import { FiltrosLeadPorTipo, LeadPorTipo, LeadStatus } from "@/types/crm";

export function useLeadsPageViewModel<T extends LeadTipo>(tipo: T, titulo: string) {
  const config = LEAD_TIPO_CONFIG[tipo];
  const { setPageTitle, openLeadDetailsDialog, openLeadMotivoDialog } = useLayout();
  const { can } = usePermissions();
  const podeEditar = can(config.permissaoEditar);
  const mudarStatus = useMudarStatusLead(tipo);

  const [visao, setVisao] = useState<LeadVisao>(LeadVisao.KANBAN);
  const [busca, setBusca] = useState("");
  const [filtros, setFiltros] = useState<FiltrosLeadPorTipo[T]>({} as FiltrosLeadPorTipo[T]);
  const buscaDebounced = useDebounce(busca.trim(), CRM_BUSCA_DEBOUNCE_MS);

  useEffect(() => {
    setPageTitle(titulo);
  }, [setPageTitle, titulo]);

  const filtrosConsulta = useMemo(
    () => ({
      ...filtros,
      busca: buscaDebounced || undefined,
      status: visao === LeadVisao.KANBAN ? undefined : filtros.status,
    }),
    [filtros, buscaDebounced, visao]
  );

  const { data: leads = [], isLoading, isFetching, refetch } = useLeads(tipo, filtrosConsulta);

  const activeFiltersCount = useMemo(() => {
    const entradas = Object.entries(filtros as Record<string, unknown>);
    return entradas.filter(([chave, valor]) => {
      if (chave === "status" && visao === LeadVisao.KANBAN) return false;
      return valor !== undefined && valor !== "";
    }).length;
  }, [filtros, visao]);

  const hasActiveFilters = busca.trim().length > 0 || activeFiltersCount > 0;

  const leadsPorStatus = useMemo(
    () => agruparLeadsPorStatus<LeadPorTipo[T] & LeadQualquer>(leads as (LeadPorTipo[T] & LeadQualquer)[], config.colunasKanban),
    [leads, config.colunasKanban]
  );

  const atualizarFiltro = <K extends keyof FiltrosLeadPorTipo[T]>(campo: K, valor: FiltrosLeadPorTipo[T][K] | undefined) => {
    setFiltros((atual) => ({ ...atual, [campo]: valor }));
  };

  const limparFiltros = () => {
    setFiltros({} as FiltrosLeadPorTipo[T]);
    setBusca("");
  };

  const abrirLead = (leadId: string) => openLeadDetailsDialog({ tipo, leadId });

  const moverLead = (leadId: string, status: LeadStatus) => {
    const lead = leads.find((item) => item.id === leadId);
    if (!lead || lead.status === status || !podeEditar) return;
    if (status === config.statusComMotivo) {
      openLeadMotivoDialog({ tipo, leadId, leadNome: lead.nome });
      return;
    }
    mudarStatus.mutate({ id: leadId, payload: { status } });
  };

  return {
    config,
    visao,
    setVisao,
    busca,
    setBusca,
    filtros,
    atualizarFiltro,
    limparFiltros,
    leads,
    leadsPorStatus,
    isLoading: isLoading && !leads.length,
    isFetching,
    hasActiveFilters,
    activeFiltersCount,
    refetch,
    podeEditar,
    isMovendo: mudarStatus.isPending,
    abrirLead,
    moverLead,
  };
}
