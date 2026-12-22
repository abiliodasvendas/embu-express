import { useMemo, useState } from "react";
import { useDeletePonto } from "@/hooks/api/usePontoMutations";
import { useTimeRecordActions } from "@/hooks/business/useTimeRecordActions";
import { useLayout } from "@/contexts/LayoutContext";
import { RegistroPonto } from "@/types/database";
import { OccurrenceFormMode } from "@/types/enums";
import { TimeRecordCard } from "./TimeRecordCard";
import { safeCloseDialog } from "@/hooks";
import { useTiposOcorrencia } from "@/hooks/api/useOcorrencias";
import { useDeleteOcorrencia } from "@/hooks/api/useOcorrenciaMutations";
import { ocorrenciaService } from "@/services/api/ocorrencia.service";
import { PONTO_STATUS_UI_CONFIG } from "@/config/ponto-ui";
import { cn } from "@/lib/utils";
import { TIPO_OCORRENCIA_SEM_ATIVIDADE } from "@/constants/ponto";
import { AusenciaManualTurnoPayload, ResumoTentativasTurno } from "@/types/ponto-bloqueio";
import { buscarResumoTentativasDoTurno } from "@/hooks/business/pontoBloqueioHelper";
import { agruparPorSituacao, getChaveDoRegistro, getTurnoDoRegistro } from "@/hooks/business/controleAtividadeHelper";
import { getLocalDate } from "@/utils/date";

interface TimeTrackingListProps {
  records: RegistroPonto[];
  showClient?: boolean;
  showActions?: boolean;
  resumoTentativasPorTurno?: Record<string, ResumoTentativasTurno>;
  addManualAbsence?: { mutateAsync: (payload: AusenciaManualTurnoPayload) => Promise<unknown> };
  removeManualAbsence?: { mutateAsync: (payload: AusenciaManualTurnoPayload) => Promise<unknown> };
}

interface TimeTrackingItemProps {
  record: RegistroPonto;
  isExpanded: boolean;
  onExpandedChange: (isExpanded: boolean) => void;
  showClient?: boolean;
  showActions?: boolean;
  onDetails: (record: RegistroPonto) => void;
  onEdit: (record: RegistroPonto) => void;
  onDelete: (record: RegistroPonto) => void;
  onMarkAbsent: (record: RegistroPonto) => void;
  isInicioBloqueado: boolean;
  resumoTentativas: ResumoTentativasTurno | null;
}

function TimeTrackingItem({
  record,
  isExpanded,
  onExpandedChange,
  showClient,
  showActions = true,
  onDetails,
  onEdit,
  onDelete,
  onMarkAbsent,
  isInicioBloqueado,
  resumoTentativas
}: TimeTrackingItemProps) {
  const actions = useTimeRecordActions({
    record,
    onDetails,
    onEdit,
    onDelete,
    onMarkAbsent
  });

  return (
    <TimeRecordCard
      record={record}
      isExpanded={isExpanded}
      onExpandedChange={onExpandedChange}
      onDetails={onDetails}
      actions={showActions ? actions : []}
      showActions={showActions}
      showClient={showClient}
      isInicioBloqueado={isInicioBloqueado}
      resumoTentativas={resumoTentativas}
    />
  );
}

export function TimeTrackingList({
  records,
  showClient = false,
  showActions = true,
  resumoTentativasPorTurno = {},
  addManualAbsence,
  removeManualAbsence
}: TimeTrackingListProps) {
  const {
    openTimeRecordDetailsDialog,
    openTimeRecordDialog,
    openConfirmationDialog,
    closeConfirmationDialog,
    openOccurrenceFormDialog
  } = useLayout();
  const { mutateAsync: deletePonto } = useDeletePonto();
  const { mutateAsync: deleteOcorrencia } = useDeleteOcorrencia();
  const { data: tiposOcorrencia = [] } = useTiposOcorrencia();

  const handleEdit = (record: RegistroPonto) => {
    openTimeRecordDialog({ record });
  };

  const handleDelete = (record: RegistroPonto) => {
    openConfirmationDialog({
      title: "Excluir Registro",
      description: "Tem certeza que deseja excluir permanentemente este registro de atividade? Esta ação não pode ser desfeita.",
      confirmText: "Sim, excluir",
      variant: "destructive",
      onConfirm: async () => {
        await deletePonto(Number(record.id));
        safeCloseDialog(closeConfirmationDialog);
      }
    });
  };

  const openDetails = (record: RegistroPonto) => {
    if (!record.entrada_hora) {
      handleEdit(record);
      return;
    }

    openTimeRecordDetailsDialog({
      record,
      onEdit: handleEdit,
      onDelete: handleDelete
    });
  };

  const removerOcorrenciasSemAtividade = async (record: RegistroPonto, tipoId: number, colaboradorClienteId: number | null) => {
    const ocorrencias = await ocorrenciaService.listOcorrencias({
      usuario_id: record.usuario_id,
      colaborador_cliente_id: colaboradorClienteId ?? undefined,
      data_inicio: record.data_referencia,
      data_fim: record.data_referencia,
      tipo_id: tipoId
    });

    for (const ocorrencia of ocorrencias ?? []) {
      if (ocorrencia.id) await deleteOcorrencia(ocorrencia.id);
    }
  };

  const handleMarkAbsent = async (record: RegistroPonto) => {
    if (!addManualAbsence || !removeManualAbsence || !record.usuario_id) return;

    const tipoSemAtividade = tiposOcorrencia.find(
      (t) => t.descricao.trim().toUpperCase() === TIPO_OCORRENCIA_SEM_ATIVIDADE
    );
    const colaboradorClienteId = getTurnoDoRegistro(record);
    const payload: AusenciaManualTurnoPayload = { usuarioId: record.usuario_id, colaboradorClienteId };

    if (record.ausencia_manual) {
      if (tipoSemAtividade) {
        try {
          await removerOcorrenciasSemAtividade(record, tipoSemAtividade.id, colaboradorClienteId);
        } catch (error) {
          console.error("Erro ao remover ocorrência automática:", error);
        }
      }

      try {
        await removeManualAbsence.mutateAsync(payload);
      } catch (error) {
        console.error("Erro ao remover ausência manual:", error);
      }
      return;
    }

    openOccurrenceFormDialog({
      collaboratorId: record.usuario_id,
      mode: OccurrenceFormMode.GENERAL,
      travarTurnoEData: true,
      defaultValues: {
        colaborador_id: record.usuario_id,
        tipo_id: tipoSemAtividade ? String(tipoSemAtividade.id) : "",
        data_ocorrencia: record.data_referencia || getLocalDate(),
        colaborador_cliente_id: colaboradorClienteId ? String(colaboradorClienteId) : "none",
        observacao: "",
        impacto_financeiro: false
      },
      onSuccess: async () => {
        await addManualAbsence.mutateAsync(payload);
      }
    });
  };

  const hoje = getLocalDate();

  const secoes = useMemo(() => agruparPorSituacao(records), [records]);
  const [registrosExpandidos, setRegistrosExpandidos] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-10">
      {secoes.map(({ situacao, registros }) => {
        const config = PONTO_STATUS_UI_CONFIG[situacao];

        return (
          <div key={situacao} className="space-y-4">
            <div className="flex items-center gap-2.5 px-1">
              <span className={cn("w-2.5 h-2.5 rounded-full shrink-0", config.borderSide)} />
              <h3 className={cn("text-xs sm:text-sm font-bold uppercase tracking-wider", config.color)}>
                {config.titulo ?? config.label} ({registros.length})
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-4 items-start">
              {registros.map((record) => {
                const chave = getChaveDoRegistro(record);

                return (
                  <TimeTrackingItem
                    key={chave}
                    record={record}
                    isExpanded={!!registrosExpandidos[chave]}
                    onExpandedChange={(isExpanded) => setRegistrosExpandidos((atuais) => ({ ...atuais, [chave]: isExpanded }))}
                    showClient={showClient}
                    showActions={showActions}
                    onDetails={openDetails}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onMarkAbsent={handleMarkAbsent}
                    isInicioBloqueado={showActions && !!record.ausencia_manual && record.data_referencia >= hoje}
                    resumoTentativas={buscarResumoTentativasDoTurno(resumoTentativasPorTurno, record.usuario_id, getTurnoDoRegistro(record))}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
