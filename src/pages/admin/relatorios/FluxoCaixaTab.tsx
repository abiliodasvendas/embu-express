import { AlertCircle } from "lucide-react";
import { useFluxoCaixaTabViewModel } from "@/hooks";
import {
  FluxoCaixaHeader,
  FluxoCaixaKpiCards,
  FluxoCaixaMarcosSection,
  FluxoCaixaLiquidezChart,
  FluxoCaixaDetalhamentoCard,
} from "@/components/features/financeiro/fluxo-caixa";

interface FluxoCaixaTabProps {
  mes: number;
  ano: number;
}

export function FluxoCaixaTab({ mes, ano }: FluxoCaixaTabProps) {
  const {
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
    diaSalariosStr,
    diaValesStr,
  } = useFluxoCaixaTabViewModel({ mes, ano });

  const showSkeleton = isLoading || isFetching;

  return (
    <div className="space-y-6">
      <FluxoCaixaHeader
        selectedEmpresaId={selectedEmpresaId}
        setSelectedEmpresaId={setSelectedEmpresaId}
        selectedEmpresa={selectedEmpresa}
        empresas={empresas}
      />

      <FluxoCaixaKpiCards fluxo={fluxo} diaSalariosStr={diaSalariosStr} isLoading={showSkeleton} />

      <FluxoCaixaMarcosSection diaSalariosStr={diaSalariosStr} diaValesStr={diaValesStr} />

      {isError && !showSkeleton ? (
        <div className="flex flex-col items-center justify-center text-center p-8 border rounded-[18px] bg-card border-border">
          <AlertCircle className="w-10 h-10 mb-2 text-destructive" />
          <p className="font-semibold text-sm text-foreground">
            Erro ao carregar projeção de fluxo de caixa.
          </p>
        </div>
      ) : (
        <>
          <FluxoCaixaLiquidezChart
            curvaDiaria={fluxo?.curva_diaria}
            isLoading={isLoading}
            isFetching={isFetching}
          />

          <FluxoCaixaDetalhamentoCard
            curvaDiaria={fluxo?.curva_diaria}
            modoVisao={modoVisao}
            setModoVisao={setModoVisao}
            isLoading={isLoading}
            isFetching={isFetching}
          />
        </>
      )}
    </div>
  );
}
