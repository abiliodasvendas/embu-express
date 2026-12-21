import { fluxoCaixaApi, FluxoCaixaResponse } from "@/services/api/fluxo-caixa.api";
import { useQuery } from "@tanstack/react-query";

export function useFluxoCaixa(mes: number, ano: number, empresaId?: number) {
  const query = useQuery<FluxoCaixaResponse>({
    queryKey: ["fluxo-caixa", mes, ano, empresaId],
    queryFn: () => fluxoCaixaApi.getFluxoCaixa(mes, ano, empresaId),
    enabled: !!mes && !!ano,
    refetchOnMount: true,
  });

  return {
    ...query,
    fluxo: query.data,
  };
}
