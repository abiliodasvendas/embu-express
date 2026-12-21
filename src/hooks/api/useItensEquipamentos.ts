import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { itemEquipamentoApi } from "@/services/api/itemEquipamento.api";
import { messages } from "@/constants/messages";
import { toast } from "@/utils/notifications/toast";
import { ApiError } from "@/types/api";
import { AssociarItemFormData, DevolverItemFormData } from "@/schemas/itensEquipamentosSchema";

export function useCategoriasQuery() {
  return useQuery({
    queryKey: ["itens-equipamentos", "categorias"],
    queryFn: () => itemEquipamentoApi.listCategorias(),
  });
}

export function useCreateCategoria() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { nome: string }) => itemEquipamentoApi.createCategoria(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.categoria.criado);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.categoria.criar, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useUpdateCategoria() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, nome }: { id: number; nome: string }) =>
      itemEquipamentoApi.updateCategoria(id, { nome }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.categoria.atualizado);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.categoria.atualizar, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useDeleteCategoria() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => itemEquipamentoApi.deleteCategoria(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.categoria.excluido);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.categoria.excluir, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useItensQuery() {
  return useQuery({
    queryKey: ["itens-equipamentos", "lista"],
    queryFn: () => itemEquipamentoApi.listItens(),
    placeholderData: keepPreviousData,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { nome: string; categoria_id: number; ativo: boolean }) =>
      itemEquipamentoApi.createItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos", "lista"] });
      toast.success(messages.itemEquipamento.sucesso.criado);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.criar, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: number; nome: string; categoria_id: number; ativo: boolean }) =>
      itemEquipamentoApi.updateItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos", "lista"] });
      toast.success(messages.itemEquipamento.sucesso.atualizado);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.atualizar, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => itemEquipamentoApi.deleteItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos", "lista"] });
      toast.success(messages.itemEquipamento.sucesso.excluido);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.excluir, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useAlocadosPorItemQuery(itemId: number, enabled: boolean = true) {
  return useQuery({
    queryKey: ["itens-equipamentos", "alocados", itemId],
    queryFn: () => itemEquipamentoApi.listAlocadosPorItem(itemId),
    enabled: !!itemId && enabled,
    staleTime: 0,
    gcTime: 0,
  });
}

export function useAssociarItens() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: AssociarItemFormData) => itemEquipamentoApi.associarItens(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.alocado);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.alocar, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useDevolverItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ alocacaoId, data }: { alocacaoId: number; data: DevolverItemFormData }) =>
      itemEquipamentoApi.devolverItem(alocacaoId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.devolvido);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.devolver, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useDevolverTodosItens() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ colaboradorId, data }: { colaboradorId: string; data: DevolverItemFormData }) =>
      itemEquipamentoApi.devolverTodosItens(colaboradorId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.todosDevolvidos);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.devolver, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useDesfazerDevolucao() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (alocacaoId: number) => itemEquipamentoApi.desfazerDevolucao(alocacaoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["itens-equipamentos"] });
      toast.success(messages.itemEquipamento.sucesso.devolucaoDesfeita);
    },
    onError: (error: ApiError) => {
      toast.error(messages.itemEquipamento.erro.desfazerDevolucao, {
        description: error.response?.data?.message || error.message,
      });
    },
  });
}

export function useItensColaboradorQuery(colaboradorId: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["itens-equipamentos", "colaborador", colaboradorId],
    queryFn: () => itemEquipamentoApi.listItensColaborador(colaboradorId),
    enabled: !!colaboradorId && enabled,
    staleTime: 0,
    gcTime: 0,
  });
}
