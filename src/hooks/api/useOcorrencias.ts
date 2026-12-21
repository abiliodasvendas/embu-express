import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { ocorrenciaService } from "@/services/api/ocorrencia.service";
import { TipoOcorrencia } from "@/types/database";

export function useOcorrencias(filtros?: {
    usuario_id?: string;
    colaborador_cliente_id?: number;
    data_inicio?: string;
    data_fim?: string;
    tipo_id?: number;
    impacto_financeiro?: boolean;
    order?: string;
    ascending?: boolean;
}, options?: Omit<UseQueryOptions<any>, 'queryKey' | 'queryFn'>) {
    return useQuery({
        queryKey: ["ocorrencias", filtros],
        queryFn: () => ocorrenciaService.listOcorrencias(filtros),
        staleTime: 0,
        refetchOnMount: true,
        ...options
    });
}

export function useTiposOcorrencia(options?: Omit<UseQueryOptions<TipoOcorrencia[]>, 'queryKey' | 'queryFn'>) {
    return useQuery({
        queryKey: ["tipos-ocorrencia"],
        queryFn: () => ocorrenciaService.listTiposOcorrencia(),
        ...options
    });
}
