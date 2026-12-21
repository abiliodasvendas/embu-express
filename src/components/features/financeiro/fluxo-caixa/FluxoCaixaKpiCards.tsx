import { Wallet, Lock } from "lucide-react";
import type { FluxoCaixaResponse } from "@/services/api/fluxo-caixa.api";
import { KpiCaixaCard } from "@/components/features/financeiro/caixa/KpiCaixaCard";
import { IndicadoresCaixaCards } from "@/components/features/financeiro/caixa/IndicadoresCaixaCards";

interface FluxoCaixaKpiCardsProps {
  fluxo?: FluxoCaixaResponse;
  diaSalariosStr: string;
  isLoading?: boolean;
}

export function FluxoCaixaKpiCards({ fluxo, diaSalariosStr, isLoading = false }: FluxoCaixaKpiCardsProps) {
  const carregando = isLoading || !fluxo;

  return (
    <div className="-mx-4 sm:mx-0 px-4 sm:px-0 flex gap-3 overflow-x-auto [scrollbar-width:none] pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-3">
      <KpiCaixaCard
        titulo="Saldo no Dia 01"
        valor={fluxo?.indicadores.saldo_inicio_mes ?? 0}
        detalhe="Soma das contas bancárias"
        icone={Wallet}
        isLoading={carregando}
      />
      <IndicadoresCaixaCards indicadores={fluxo?.indicadores} isLoading={carregando} />
      <KpiCaixaCard
        titulo="Reservado para Convênios"
        valor={fluxo?.saldo_retido_convenios ?? 0}
        detalhe={`Descontado dia ${diaSalariosStr} • Programado por parceiro`}
        icone={Lock}
        isLoading={carregando}
      />
    </div>
  );
}
