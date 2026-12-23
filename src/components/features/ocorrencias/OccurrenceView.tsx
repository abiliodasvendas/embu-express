import { FILTER_CONTROL_CLASSNAME } from "@/components/filters/filterStyles";
import { UnifiedEmptyState } from "@/components/empty/UnifiedEmptyState";
import { PullToRefreshWrapper } from "@/components/navigation/PullToRefreshWrapper";
import { Combobox } from "@/components/ui/combobox";
import { PeriodoFilter } from "@/components/filters";
import { Periodo } from "@/hooks/business/periodoHelper";
import { Label } from "@/components/ui/label";
import { FilterOptions, OccurrenceFormMode, OcorrenciaImpactoFilter } from "@/types/enums";
import { safeCloseDialog, useOccurrenceViewModel } from "@/hooks";
import { History } from "lucide-react";
import { useLayout } from "@/contexts/LayoutContext";
import { useDeleteOcorrencia } from "@/hooks/api/useOcorrenciaMutations";
import { useCollaborators } from "@/hooks/api/useCollaborators";
import { OccurrenceDailyItem } from "./OccurrenceDailyItem";
import { OccurrencePrintSection } from "./OccurrencePrintSection";
import { messages } from "@/constants/messages";
import { cpfMask } from "@/utils/masks";
import { useMemo } from "react";
import { Ocorrencia } from "@/types/database";
import { cn } from "@/lib/utils";

interface OccurrenceViewProps {
  usuarioId?: string;
  periodo?: Periodo;
  showFilters?: boolean;
  onOccurrenceDeleted?: () => void;
  impactoPadrao?: string;
  colaboradorNome?: string;
  cpf?: string;
}

export function OccurrenceView({
  usuarioId,
  periodo,
  showFilters = true,
  onOccurrenceDeleted,
  impactoPadrao,
  colaboradorNome,
  cpf,
}: OccurrenceViewProps) {
  const {
    openConfirmationDialog,
    closeConfirmationDialog,
    openOccurrenceDetailsDialog,
    closeOccurrenceDetailsDialog,
    openOccurrenceFormDialog,
  } = useLayout();
  const deleteMutation = useDeleteOcorrencia();
  const { data: collaboratorsResponse } = useCollaborators({}, { enabled: !usuarioId });
  const collaborators = useMemo(() => {
    if (!collaboratorsResponse) return [];
    if (Array.isArray(collaboratorsResponse)) return collaboratorsResponse;
    return collaboratorsResponse.data || [];
  }, [collaboratorsResponse]);

  const vm = useOccurrenceViewModel({
    usuarioId,
    periodo,
    impactoPadrao,
    syncWithUrl: !usuarioId,
  });

  const printUsuarioId =
    usuarioId ?? (vm.filters.selectedUsuario !== FilterOptions.TODOS ? vm.filters.selectedUsuario : undefined);
  const printColaborador = collaborators.find((c) => String(c.id) === printUsuarioId);

  const handleDelete = (occurrence: Ocorrencia) => {
    if (!occurrence.id) return;
    const occId = occurrence.id;

    openConfirmationDialog({
      title: "Remover Ocorrência",
      description: `Deseja realmente remover esta ocorrência de ${occurrence.tipo?.descricao || "ocorrência"}?`,
      confirmText: "Remover",
      variant: "destructive",
      onConfirm: async () => {
        await deleteMutation.mutateAsync(occId);
        closeOccurrenceDetailsDialog();
        safeCloseDialog(closeConfirmationDialog);
        vm.refetch();
        onOccurrenceDeleted?.();
      },
    });
  };

  const handleEdit = (occurrence: Ocorrencia) => {
    openOccurrenceFormDialog({
      collaboratorId: occurrence.colaborador_id,
      mode: occurrence.impacto_financeiro ? OccurrenceFormMode.FINANCIAL : OccurrenceFormMode.GENERAL,
      defaultValues: {
        id: occurrence.id,
        colaborador_id: occurrence.colaborador_id,
        tipo_id: String(occurrence.tipo_id),
        data_ocorrencia: occurrence.data_ocorrencia,
        valor: occurrence.valor ?? undefined,
        impacto_financeiro: occurrence.impacto_financeiro,
        tipo_lancamento: occurrence.tipo_lancamento,
        colaborador_cliente_id: occurrence.colaborador_cliente_id ? String(occurrence.colaborador_cliente_id) : "none",
        observacao: occurrence.observacao,
      },
      onSuccess: () => {
        closeOccurrenceDetailsDialog();
        vm.refetch();
        onOccurrenceDeleted?.();
      },
    });
  };

  const displayOccurrences = vm.occurrences as Ocorrencia[];

  return (
    <PullToRefreshWrapper onRefresh={async () => { await vm.refetch(); }}>
      {printUsuarioId && (
        <OccurrencePrintSection
          ocorrencias={displayOccurrences}
          periodo={vm.periodo}
          colaboradorNome={colaboradorNome ?? printColaborador?.nome_completo ?? displayOccurrences[0]?.colaborador?.nome_completo}
          cpf={cpf ?? (printColaborador?.cpf ? cpfMask(printColaborador.cpf) : undefined)}
        />
      )}
      <div className="space-y-6 print:hidden">
        {showFilters && (
          <div
            className={cn(
              "grid grid-cols-1 gap-3 items-end",
              usuarioId ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-4 lg:grid-cols-6"
            )}
          >
            {!usuarioId && (
              <div className="md:col-span-2 space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground ml-1">Colaborador</Label>
                <Combobox
                  options={[
                    { value: FilterOptions.TODOS, label: "Todos os colaboradores" },
                    ...collaborators.map((c) => ({ value: String(c.id), label: c.nome_completo })),
                  ]}
                  value={vm.filters.selectedUsuario || FilterOptions.TODOS}
                  onSelect={(val) => vm.setUsuario(val || FilterOptions.TODOS)}
                  placeholder="Selecione um colaborador..."
                  searchPlaceholder="Buscar colaborador..."
                  emptyText="Nenhum colaborador encontrado."
                  className={FILTER_CONTROL_CLASSNAME}
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground ml-1">Tipo</Label>
              <Combobox
                options={[
                  { value: FilterOptions.TODOS, label: "Todos os tipos" },
                  ...vm.tiposOcorrencia.map((t) => ({ value: String(t.id), label: t.descricao })),
                ]}
                value={vm.filters.selectedTipo || FilterOptions.TODOS}
                onSelect={(val) => vm.setTipo(val || FilterOptions.TODOS)}
                placeholder="Filtrar por tipo..."
                className={FILTER_CONTROL_CLASSNAME}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-muted-foreground ml-1">Financeiro</Label>
              <Combobox
                options={[
                  { value: FilterOptions.TODOS, label: "Todas" },
                  { value: OcorrenciaImpactoFilter.FINANCEIRAS, label: "Financeiras" },
                  { value: OcorrenciaImpactoFilter.NAO_FINANCEIRAS, label: "Não financeiras" },
                ]}
                value={vm.filters.selectedImpacto || FilterOptions.TODOS}
                onSelect={(val) => vm.setImpacto(val || FilterOptions.TODOS)}
                placeholder="Filtrar por impacto..."
                className={FILTER_CONTROL_CLASSNAME}
              />
            </div>

            {!periodo && (
              <div className="md:col-span-2 space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground ml-1">Período</Label>
                <PeriodoFilter value={vm.periodo} onChange={vm.setPeriodo} />
              </div>
            )}
          </div>
        )}

        <div className="space-y-2.5 relative">
          {vm.isFetching && !vm.isInitialLoading && (
            <div className="absolute -top-3 left-0 right-0 h-1 bg-surface-alt overflow-hidden rounded-full z-20">
              <div className="h-full bg-primary w-full animate-pulse" />
            </div>
          )}
          {vm.isInitialLoading ? (
            <div className="space-y-2.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted/40 animate-pulse rounded-[18px] border border-border" />
              ))}
            </div>
          ) : displayOccurrences.length === 0 ? (
            <UnifiedEmptyState
              icon={History}
              title="Nenhuma ocorrência"
              description={
                vm.canViewAll
                  ? "Não há registros para os filtros selecionados."
                  : messages.ocorrencia.erro.semPermissao
              }
            />
          ) : (
            <div className={cn("space-y-2.5 transition-opacity duration-200", vm.isFetching && "opacity-50 pointer-events-none")}>
              {displayOccurrences.map((oc) => (
                <OccurrenceDailyItem
                  key={oc.id}
                  occurrence={oc}
                  showCollaborator={!usuarioId}
                  onClick={(occurrence) =>
                    openOccurrenceDetailsDialog({
                      occurrence,
                      onDelete: !occurrence.is_virtual ? () => handleDelete(occurrence) : undefined,
                      onEdit: !occurrence.is_virtual ? () => handleEdit(occurrence) : undefined,
                    })
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </PullToRefreshWrapper>
  );
}
