import { messages } from "@/constants/messages";
import { TIME_RECORD_QUERY_KEY } from "./useTimeRecord";
import { TURNOS_BLOQUEADOS_HOJE_QUERY_KEY } from "./useTurnosBloqueadosHoje";
import { pontoApi } from "@/services/api/ponto.api";
import { RegistroPonto, PontoLocation } from "@/types/database";
import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ApiError } from "@/types/api";

/**
 * Invalida caches relacionados a atividade para garantir que o espelho e o financeiro estejam sempre corretos.
 */
async function invalidatePontoCache(queryClient: QueryClient, _colaboradorId?: string) {
  // Invalidar a chave pai já invalida todas as chaves filhas/específicas por padrão no React Query
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["time-records"] }),
    queryClient.invalidateQueries({ queryKey: [TIME_RECORD_QUERY_KEY] }),
    queryClient.invalidateQueries({ queryKey: ["time-mirror"] }),
    queryClient.invalidateQueries({ queryKey: ["financeiro-extrato"] }),
    queryClient.invalidateQueries({ queryKey: ["ocorrencias"] }),
    queryClient.invalidateQueries({ queryKey: ["public-time-mirror"] }),
    queryClient.invalidateQueries({ queryKey: ["public-time-tracking"] }),
  ]);
}

export function useUpdatePonto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<RegistroPonto> }) =>
      pontoApi.updateRegistro(id, data),
    onSuccess: async (_data, variables) => {
      await invalidatePontoCache(queryClient, variables.data?.usuario_id);
      toast.success(messages.ponto.sucesso.atualizado);
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.erro.generico;
      toast.error(messages.ponto.erro.atualizar, {
        description: message,
      });
    },
  });
}

export function useCreatePonto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<RegistroPonto>) => pontoApi.createRegistro(data),
    onSuccess: async (_data, variables) => {
      await invalidatePontoCache(queryClient, variables.usuario_id);
      toast.success(messages.ponto.sucesso.criado);
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.erro.generico;
      toast.error(messages.ponto.erro.criar, {
        description: message,
      });
    },
  });
}

export function useDeletePonto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => pontoApi.deleteRegistro(id),
    onSuccess: async () => {
      await invalidatePontoCache(queryClient);
      toast.success(messages.ponto.sucesso.excluido);
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.erro.generico;
      toast.error(messages.ponto.erro.excluir, {
        description: message,
      });
    },
  });
}

export function useTogglePonto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Parameters<typeof pontoApi.toggle>[0]) => pontoApi.toggle(data),
    onSuccess: async () => {
      await invalidatePontoCache(queryClient);
      toast.success(messages.ponto.sucesso.registrado);
    },
    onError: (error: ApiError) => {
      queryClient.invalidateQueries({ queryKey: [TURNOS_BLOQUEADOS_HOJE_QUERY_KEY] });
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.erro.generico;
      toast.error(messages.ponto.erro.registrar, {
        description: message,
      });
    },
  });
}

export function useIniciarPausa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ pontoId, data }: { pontoId: number; data: { inicio_hora?: string; inicio_km?: number; inicio_loc?: PontoLocation } }) =>
      pontoApi.iniciarPausa(pontoId, data),
    onSuccess: async () => {
      await invalidatePontoCache(queryClient);
      toast.success(messages.ponto.sucesso.pausaIniciada);
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.ponto.erro.iniciarPausa;
      toast.error(message);
    },
  });
}

export function useFinalizarPausa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ pausaId, data }: { pausaId: number; data: { fim_hora?: string; fim_km?: number; fim_loc?: PontoLocation } }) =>
      pontoApi.finalizarPausa(pausaId, data),
    onSuccess: async () => {
      await invalidatePontoCache(queryClient);
      toast.success(messages.ponto.sucesso.pausaFinalizada);
    },
    onError: (error: ApiError) => {
      const message = error.response?.data?.error || error.response?.data?.message || error.message || messages.ponto.erro.finalizarPausa;
      toast.error(message);
    },
  });
}
