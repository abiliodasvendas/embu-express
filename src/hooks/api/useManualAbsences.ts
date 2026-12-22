import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pontoApi } from "@/services/api/ponto.api";
import { AusenciaManualTurnoPayload } from "@/types/ponto-bloqueio";

export function useManualAbsences(date: string) {
  const queryClient = useQueryClient();
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: ["time-records"] });

  const addManualAbsence = useMutation({
    mutationFn: (payload: AusenciaManualTurnoPayload) => pontoApi.addManualAbsence(date, payload),
    onSuccess,
  });

  const removeManualAbsence = useMutation({
    mutationFn: (payload: AusenciaManualTurnoPayload) => pontoApi.removeManualAbsence(date, payload),
    onSuccess,
  });

  return {
    addManualAbsence,
    removeManualAbsence,
  };
}
