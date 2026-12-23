import { useMemo } from "react";
import { PERMISSIONS } from "@/constants/permissions.enum";
import { useLayout } from "@/contexts/LayoutContext";
import { useDesfazerDevolucao, useItensColaboradorQuery } from "@/hooks/api/useItensEquipamentos";
import { obterDataMinimaDevolucao, separarAlocacoesPorSituacao } from "@/hooks/business/alocacaoItemHelper";
import { usePermissions } from "@/hooks/business/usePermissions";
import { ColaboradorItem } from "@/types/database";
import { safeCloseDialog } from "@/utils/dialogUtils";

export function useCollaboratorItemsViewModel(colaboradorId: string) {
  const { can } = usePermissions();
  const { data: alocacoes = [], isLoading, refetch } = useItensColaboradorQuery(
    colaboradorId,
    can(PERMISSIONS.EQUIPAMENTOS.VER)
  );
  const desfazerMutation = useDesfazerDevolucao();
  const {
    openAlocarEquipamentoDialog,
    openDevolverItemDialog,
    openConfirmationDialog,
    closeConfirmationDialog,
  } = useLayout();

  const { emAberto, devolvidas } = useMemo(() => separarAlocacoesPorSituacao(alocacoes), [alocacoes]);

  const abrirAlocar = () => openAlocarEquipamentoDialog({ colaboradorId, onSuccess: refetch });

  const abrirDevolver = (alocacao: ColaboradorItem) =>
    openDevolverItemDialog({
      titulo: "Devolver Equipamento",
      subtitulo: alocacao.item?.nome ?? "",
      dataMinima: alocacao.data_alocacao,
      alocacaoId: alocacao.id,
    });

  const abrirDevolverTodos = () =>
    openDevolverItemDialog({
      titulo: "Devolver Todos os Equipamentos",
      subtitulo: `${emAberto.length} ${emAberto.length === 1 ? "item será devolvido" : "itens serão devolvidos"}`,
      dataMinima: obterDataMinimaDevolucao(emAberto),
      colaboradorId,
    });

  const confirmarDesfazerDevolucao = (alocacao: ColaboradorItem) =>
    openConfirmationDialog({
      title: "Desfazer Devolução",
      description: `O item "${alocacao.item?.nome ?? ""}" voltará para os itens alocados do colaborador.`,
      confirmText: "Sim, desfazer",
      variant: "warning",
      onConfirm: async () => {
        try {
          await desfazerMutation.mutateAsync(alocacao.id);
        } finally {
          safeCloseDialog(closeConfirmationDialog);
        }
      },
    });

  return {
    emAberto,
    devolvidas,
    isLoading,
    isDesfazendo: desfazerMutation.isPending,
    abrirAlocar,
    abrirDevolver,
    abrirDevolverTodos,
    confirmarDesfazerDevolucao,
  };
}
