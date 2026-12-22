import { pontoApi } from "@/services/api/ponto.api";
import { RegistroPonto } from "@/types/database";
import { useQuery } from "@tanstack/react-query";

export const TIME_RECORD_QUERY_KEY = "time-record";

export function useTimeRecord(id: number | null) {
    return useQuery<RegistroPonto>({
        queryKey: [TIME_RECORD_QUERY_KEY, id],
        queryFn: () => pontoApi.getById(id!),
        enabled: !!id,
        staleTime: 0,
        gcTime: 0,
    });
}
