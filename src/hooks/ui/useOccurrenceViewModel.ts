import { useMemo } from "react";
import { useHierarchyFilters, useFiltersManager, UseFiltersOptions, useUrlState } from "./useFilters";
import { usePeriodoFilter } from "./usePeriodoFilter";
import { useOcorrencias, useTiposOcorrencia } from "@/hooks/api/useOcorrencias";
import { useOccurrenceBusiness } from "../business/useOccurrenceBusiness";
import { usePermissions } from "../business/usePermissions";
import { PERMISSIONS } from "@/constants/permissions.enum";
import { FilterOptions, OcorrenciaImpactoFilter } from "@/types/enums";
import { Periodo } from "../business/periodoHelper";

interface UseOccurrenceViewModelOptions extends UseFiltersOptions {
  usuarioId?: string;
  periodo?: Periodo;
  impactoPadrao?: string;
}

const OCCURRENCE_FILTER_PARAMS = ["usuario", "data_inicio", "data_fim", "tipo_id", "impacto"];

const impactoFilterToBoolean = (value: string): boolean | undefined => {
  if (value === OcorrenciaImpactoFilter.FINANCEIRAS) return true;
  if (value === OcorrenciaImpactoFilter.NAO_FINANCEIRAS) return false;
  return undefined;
};

export function useOccurrenceViewModel(options: UseOccurrenceViewModelOptions = {}) {
  const { usuarioId: initialUsuarioId, ...filterOptions } = options;
  const { can, profile, isLoading: isLoadingPermissoes } = usePermissions();

  const { syncWithUrl = true } = filterOptions;

  const { selectedUsuario, setSelectedUsuario } = useHierarchyFilters({
    usuarioParam: "usuario",
    syncWithUrl
  });

  const { periodo: periodoFiltro, setPeriodo } = usePeriodoFilter({ syncWithUrl });
  const periodo = options.periodo ?? periodoFiltro;

  const [selectedTipo, setSelectedTipo] = useUrlState<string>({
    key: "tipo_id",
    defaultValue: FilterOptions.TODOS,
    syncWithUrl
  });

  const [selectedImpacto, setSelectedImpacto] = useUrlState<string>({
    key: "impacto",
    defaultValue: options.impactoPadrao ?? FilterOptions.TODOS,
    syncWithUrl
  });

  const { clearFilters, hasActiveFilters } = useFiltersManager(OCCURRENCE_FILTER_PARAMS, syncWithUrl);
  
  const filters = useMemo(() => ({
    selectedUsuario, setSelectedUsuario,
    periodo, setPeriodo,
    selectedTipo, setSelectedTipo,
    selectedImpacto, setSelectedImpacto,
    clearFilters, hasActiveFilters
  }), [
    selectedUsuario, setSelectedUsuario,
    periodo, setPeriodo,
    selectedTipo, setSelectedTipo,
    selectedImpacto, setSelectedImpacto,
    clearFilters, hasActiveFilters
  ]);

  const canViewAll = can(PERMISSIONS.OCORRENCIAS.VER);
  const finalUsuarioId = initialUsuarioId || (canViewAll ? (filters.selectedUsuario === 'todos' ? undefined : filters.selectedUsuario) : profile?.id);

  const { data: rawOccurrences = [], isLoading, isFetching, refetch } = useOcorrencias({
    data_inicio: periodo.inicio,
    data_fim: periodo.fim,
    tipo_id: filters.selectedTipo === FilterOptions.TODOS ? undefined : Number(filters.selectedTipo),
    impacto_financeiro: impactoFilterToBoolean(filters.selectedImpacto),
    usuario_id: finalUsuarioId || undefined,
    order: "data_ocorrencia",
    ascending: false,
  }, {
    enabled: canViewAll
  });

  const isInitialLoading = isLoadingPermissoes || (isLoading && !rawOccurrences.length);

  const { data: tiposOcorrencia = [] } = useTiposOcorrencia();

  const business = useOccurrenceBusiness();
  const occurrences = useMemo(() => business.processOccurrences(rawOccurrences), [rawOccurrences, business]);

  return useMemo(() => ({
    filters,
    periodo,
    occurrences,
    tiposOcorrencia,
    isLoading,
    isInitialLoading,
    isFetching,
    canViewAll,
    usuarioId: finalUsuarioId,
    
    refetch,
    setPeriodo,
    setUsuario: filters.setSelectedUsuario,
    setTipo: filters.setSelectedTipo,
    setImpacto: filters.setSelectedImpacto
  }), [
    filters, periodo, setPeriodo, occurrences, tiposOcorrencia, isLoading, isInitialLoading, isFetching, canViewAll, finalUsuarioId, refetch
  ]);
}
