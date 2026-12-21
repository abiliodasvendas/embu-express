import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useSession } from "@/hooks/business/useSession";
import { pontoApi } from "@/services/api/ponto.api";
import { AusenciaManualTurnoPayload } from "@/types/ponto-bloqueio";

export const MANUAL_ABSENCES_QUERY_KEY = "manualAbsences";

export function useManualAbsences(date: Date, enabled = true) {
  const queryClient = useQueryClient();
  const { session } = useSession();
  const dateStr = format(date, "yyyy-MM-dd");
  const queryKey = [MANUAL_ABSENCES_QUERY_KEY, dateStr];

  const { data: ausenciasManuais = [], isLoading } = useQuery({
    queryKey,
    queryFn: () => pontoApi.listManualAbsences(dateStr),
    enabled: enabled && !!session?.access_token,
  });

  const addManualAbsence = useMutation({
    mutationFn: (payload: AusenciaManualTurnoPayload) => pontoApi.addManualAbsence(dateStr, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const removeManualAbsence = useMutation({
    mutationFn: (payload: AusenciaManualTurnoPayload) => pontoApi.removeManualAbsence(dateStr, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return {
    ausenciasManuais,
    isLoading,
    addManualAbsence,
    removeManualAbsence,
  };
}
