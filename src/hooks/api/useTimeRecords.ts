import { CONTROLE_ATIVIDADE_REFETCH_MS } from "@/constants/ponto";
import { FilterOptions } from "@/types/enums";
import { apiClient } from "@/services/api/client";
import { RegistroPonto } from "@/types/database";
import { useQuery } from "@tanstack/react-query";

interface UseTimeRecordsParams {
  date: string; // YYYY-MM-DD
  searchTerm?: string;
  usuarioId?: string;
  clienteId?: string;
  incluirTodos?: boolean;
}

export function useTimeRecords({ date, searchTerm, usuarioId, clienteId, incluirTodos }: UseTimeRecordsParams) {
  return useQuery({
    queryKey: ["time-records", date, searchTerm, usuarioId, clienteId, incluirTodos],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (date) params.append("data_referencia", date);
      if (searchTerm) params.append("searchTerm", searchTerm);
      if (usuarioId && usuarioId !== FilterOptions.TODOS) params.append("usuario_id", usuarioId);
      if (clienteId && clienteId !== FilterOptions.TODOS) params.append("cliente_id", clienteId);
      if (incluirTodos) params.append("incluir_todos", "true");

      const response = await apiClient.get<RegistroPonto[]>(`/pontos?${params.toString()}`);
      return response.data;
    },
    refetchInterval: CONTROLE_ATIVIDADE_REFETCH_MS,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true, 
  });
}
