import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getPeriodoMesAtual, isPeriodoValido, Periodo } from "@/hooks/business/periodoHelper";

interface UsePeriodoFilterOptions {
  inicioParam?: string;
  fimParam?: string;
  syncWithUrl?: boolean;
  defaultValue?: Periodo;
}

export function usePeriodoFilter(options: UsePeriodoFilterOptions = {}) {
  const {
    inicioParam = "data_inicio",
    fimParam = "data_fim",
    syncWithUrl = true,
  } = options;

  const defaultPeriodo = useMemo(
    () => options.defaultValue ?? getPeriodoMesAtual(),
    [options.defaultValue]
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [localPeriodo, setLocalPeriodo] = useState<Periodo>(defaultPeriodo);

  const periodo = useMemo<Periodo>(() => {
    if (!syncWithUrl) return localPeriodo;
    const periodoUrl = {
      inicio: searchParams.get(inicioParam) ?? undefined,
      fim: searchParams.get(fimParam) ?? undefined,
    };
    return isPeriodoValido(periodoUrl) ? periodoUrl : defaultPeriodo;
  }, [syncWithUrl, localPeriodo, searchParams, inicioParam, fimParam, defaultPeriodo]);

  const setPeriodo = useCallback(
    (novoPeriodo: Periodo) => {
      if (!isPeriodoValido(novoPeriodo)) return;

      if (!syncWithUrl) {
        setLocalPeriodo(novoPeriodo);
        return;
      }

      const isDefault =
        novoPeriodo.inicio === defaultPeriodo.inicio && novoPeriodo.fim === defaultPeriodo.fim;

      setSearchParams(
        (prev) => {
          const params = new URLSearchParams(prev);
          if (isDefault) {
            params.delete(inicioParam);
            params.delete(fimParam);
          } else {
            params.set(inicioParam, novoPeriodo.inicio);
            params.set(fimParam, novoPeriodo.fim);
          }
          return params;
        },
        { replace: true }
      );
    },
    [syncWithUrl, defaultPeriodo, setSearchParams, inicioParam, fimParam]
  );

  return { periodo, setPeriodo };
}
