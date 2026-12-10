import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { messages } from "@/constants/messages";
import { CRM_QUERY_KEYS } from "@/constants/crm.constants";
import { crmApi } from "@/services/api/crm.api";
import { ApiError } from "@/types/api";
import { LeadTipo } from "@/types/enums";
import { EditarLeadPayload, MudarStatusLeadPayload } from "@/types/crm";

function useInvalidarLeads(tipo: LeadTipo) {
  const queryClient = useQueryClient();
  return (id: string) => {
    queryClient.invalidateQueries({ queryKey: [CRM_QUERY_KEYS.LEADS, tipo] });
    queryClient.invalidateQueries({ queryKey: [CRM_QUERY_KEYS.RESUMO, tipo] });
    queryClient.invalidateQueries({ queryKey: [CRM_QUERY_KEYS.LEAD, tipo, id] });
  };
}

function descricaoErro(error: ApiError) {
  return { description: error.response?.data?.error || error.message };
}

export function useMudarStatusLead(tipo: LeadTipo) {
  const invalidar = useInvalidarLeads(tipo);
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: MudarStatusLeadPayload }) =>
      crmApi.mudarStatus(tipo, id, payload),
    onSuccess: (_data, { id }) => {
      invalidar(id);
      toast.success(messages.crm.sucesso.statusAlterado);
    },
    onError: (error: ApiError) => toast.error(messages.crm.erro.mudarStatus, descricaoErro(error)),
  });
}

export function useEditarLead(tipo: LeadTipo) {
  const invalidar = useInvalidarLeads(tipo);
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: EditarLeadPayload }) => crmApi.editar(tipo, id, payload),
    onSuccess: (_data, { id }) => {
      invalidar(id);
      toast.success(messages.crm.sucesso.atualizado);
    },
    onError: (error: ApiError) => toast.error(messages.crm.erro.atualizar, descricaoErro(error)),
  });
}

export function useAdicionarNotaLead(tipo: LeadTipo) {
  const invalidar = useInvalidarLeads(tipo);
  return useMutation({
    mutationFn: ({ id, texto }: { id: string; texto: string }) => crmApi.adicionarNota(tipo, id, texto),
    onSuccess: (_data, { id }) => {
      invalidar(id);
      toast.success(messages.crm.sucesso.nota);
    },
    onError: (error: ApiError) => toast.error(messages.crm.erro.nota, descricaoErro(error)),
  });
}
