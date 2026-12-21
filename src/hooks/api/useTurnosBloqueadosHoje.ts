import { useQuery } from "@tanstack/react-query";
import { pontoApi } from "@/services/api/ponto.api";

export const TURNOS_BLOQUEADOS_HOJE_QUERY_KEY = "turnosBloqueadosHoje";

export function useTurnosBloqueadosHoje(usuarioId: string | undefined) {
  return useQuery({
    queryKey: [TURNOS_BLOQUEADOS_HOJE_QUERY_KEY, usuarioId],
    queryFn: () => pontoApi.getTurnosBloqueadosHoje(usuarioId as string),
    enabled: !!usuarioId,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
}
