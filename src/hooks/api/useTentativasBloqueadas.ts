import { useQuery } from "@tanstack/react-query";
import { pontoApi } from "@/services/api/ponto.api";

export const TENTATIVAS_BLOQUEADAS_QUERY_KEY = "tentativasInicioBloqueadas";
const TENTATIVAS_BLOQUEADAS_REFETCH_MS = 15000;

export function useTentativasBloqueadas(dataReferencia: string, enabled: boolean) {
  return useQuery({
    queryKey: [TENTATIVAS_BLOQUEADAS_QUERY_KEY, dataReferencia],
    queryFn: () => pontoApi.listTentativasBloqueadas(dataReferencia),
    enabled,
    refetchInterval: TENTATIVAS_BLOQUEADAS_REFETCH_MS,
    refetchIntervalInBackground: true,
  });
}
