import { useState } from "react";
import { useLayout } from "@/contexts/LayoutContext";
import { useLeadDetalhe } from "@/hooks/api/useLeads";
import { useAdicionarNotaLead, useEditarLead, useMudarStatusLead } from "@/hooks/api/useLeadMutations";
import { usePermissions } from "@/hooks/business/usePermissions";
import { LEAD_TIPO_CONFIG, deInputDataHora } from "@/hooks/business/leadCrmHelper";
import { useResponsaveisLead } from "./useResponsaveisLead";
import { LeadTipo } from "@/types/enums";
import { LeadStatus } from "@/types/crm";

export function useLeadDetailsViewModel(tipo: LeadTipo, leadId: string) {
  const config = LEAD_TIPO_CONFIG[tipo];
  const { openLeadMotivoDialog } = useLayout();
  const { can } = usePermissions();
  const { data, isLoading } = useLeadDetalhe(tipo, leadId);
  const responsaveis = useResponsaveisLead();
  const mudarStatus = useMudarStatusLead(tipo);
  const editar = useEditarLead(tipo);
  const adicionarNota = useAdicionarNotaLead(tipo);
  const [nota, setNota] = useState("");

  const lead = data?.lead;
  const podeEditar = can(config.permissaoEditar);

  const handleStatusChange = (status: LeadStatus) => {
    if (!lead || status === lead.status) return;
    if (status === config.statusComMotivo) {
      openLeadMotivoDialog({ tipo, leadId, leadNome: lead.nome });
      return;
    }
    mudarStatus.mutate({ id: leadId, payload: { status } });
  };

  const handleResponsavelChange = (responsavelId: string) => {
    editar.mutate({ id: leadId, payload: { responsavel_id: responsavelId || null } });
  };

  const handleProximoContatoChange = (valor: string) => {
    editar.mutate({ id: leadId, payload: { proximo_contato_em: deInputDataHora(valor) } });
  };

  const handleAdicionarNota = async () => {
    const texto = nota.trim();
    if (!texto) return;
    await adicionarNota.mutateAsync({ id: leadId, texto });
    setNota("");
  };

  return {
    config,
    lead,
    historico: data?.historico ?? [],
    isLoading,
    podeEditar,
    responsaveis,
    nota,
    setNota,
    isSalvando: mudarStatus.isPending || editar.isPending,
    isSalvandoNota: adicionarNota.isPending,
    handleStatusChange,
    handleResponsavelChange,
    handleProximoContatoChange,
    handleAdicionarNota,
  };
}
