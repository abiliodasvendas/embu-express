import { useState, useMemo } from "react";
import { useFluxoCaixa } from "@/hooks/api/useFluxoCaixa";
import { useEmpresas } from "@/hooks/api/useEmpresas";

export type ModoVisaoFluxo = "realizado" | "projetado";

interface UseFluxoCaixaTabViewModelProps {
  mes: number;
  ano: number;
}

const formatarDia = (dia: number) => String(dia).padStart(2, "0");

export function useFluxoCaixaTabViewModel({ mes, ano }: UseFluxoCaixaTabViewModelProps) {
  const [selectedEmpresaId, setSelectedEmpresaId] = useState<string>("todas");
  const [modoVisao, setModoVisao] = useState<ModoVisaoFluxo>("realizado");
  const empresaIdNumber = selectedEmpresaId === "todas" ? undefined : Number(selectedEmpresaId);

  const { data: empresas = [] } = useEmpresas();
  const { fluxo, isLoading, isFetching, isError } = useFluxoCaixa(mes, ano, empresaIdNumber);

  const selectedEmpresa = useMemo(() => {
    return empresas.find((e) => String(e.id) === selectedEmpresaId);
  }, [empresas, selectedEmpresaId]);

  return {
    selectedEmpresaId,
    setSelectedEmpresaId,
    selectedEmpresa,
    empresas,
    fluxo,
    isLoading,
    isFetching,
    isError,
    modoVisao,
    setModoVisao,
    diaSalariosStr: formatarDia(fluxo?.config_dias.dia_salarios ?? 7),
    diaValesStr: formatarDia(fluxo?.config_dias.dia_vales ?? 20),
  };
}
