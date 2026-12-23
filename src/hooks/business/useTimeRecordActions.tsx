import { usePermissions } from "@/hooks/business/usePermissions";
import { PERMISSIONS } from "@/constants/permissions.enum";
import { RegistroPonto } from "@/types/database";
import { ActionItem } from "@/types/actions";
import { Edit2, Eye, Trash2, PlusCircle, Ban, Undo2 } from "lucide-react";
import { podeMarcarSemAtividade } from "./controleAtividadeHelper";

interface UseTimeRecordActionsProps {
  record: RegistroPonto;
  onDetails?: (record: RegistroPonto) => void;
  onEdit: (record: RegistroPonto) => void;
  onDelete: (record: RegistroPonto) => void;
  onMarkAbsent?: (record: RegistroPonto) => void;
}

export function useTimeRecordActions({
  record,
  onDetails,
  onEdit,
  onDelete,
  onMarkAbsent,
}: UseTimeRecordActionsProps): ActionItem[] {
  const { can } = usePermissions();
  const actions: ActionItem[] = [];

  if (onDetails && record.entrada_hora) {
    actions.push({
      label: "Ver detalhes",
      icon: <Eye className="h-4 w-4" />,
      onClick: () => onDetails(record),
    });
  }

  if (can(PERMISSIONS.PONTO.ADMIN_EDITAR) && onMarkAbsent && podeMarcarSemAtividade(record)) {
    actions.push({
      label: record.ausencia_manual ? "Voltar para Fora do Previsto" : "Marcar Sem Atividade",
      icon: record.ausencia_manual ? <Undo2 className="h-4 w-4" /> : <Ban className="h-4 w-4" />,
      onClick: () => onMarkAbsent(record),
    });
  }

  if (can(PERMISSIONS.PONTO.ADMIN_EDITAR)) {
    if (!record.entrada_hora) {
      actions.push({
        label: "Registrar Atividade",
        icon: <PlusCircle className="h-4 w-4" />,
        onClick: () => onEdit(record),
      });
    } else {
      actions.push({
        label: "Editar Atividade",
        icon: <Edit2 className="h-4 w-4" />,
        onClick: () => onEdit(record),
      });
    }
  }

  if (can(PERMISSIONS.PONTO.ADMIN_DELETAR) && record.entrada_hora) {
    actions.push({
      label: "Excluir",
      icon: <Trash2 className="h-4 w-4" />,
      onClick: () => onDelete(record),
      isDestructive: true,
      variant: "destructive",
    });
  }

  return actions;
}
