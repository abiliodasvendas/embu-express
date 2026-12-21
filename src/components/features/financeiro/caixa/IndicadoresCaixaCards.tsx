import { ArrowDownLeft, ArrowUpRight, Scale, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/utils/formatters/currency";
import { IndicadoresCaixa } from "@/types/database";
import { obterTomPorSinal, obterTomSaldo } from "@/hooks/business/caixaHelper";
import { KpiCaixaCard } from "./KpiCaixaCard";

interface IndicadoresCaixaCardsProps {
  indicadores?: IndicadoresCaixa;
  isLoading: boolean;
}

export function IndicadoresCaixaCards({ indicadores, isLoading }: IndicadoresCaixaCardsProps) {
  const resultado = indicadores?.resultado_do_mes ?? 0;
  const saldoPrevisto = indicadores?.saldo_previsto_fim_mes ?? 0;

  return (
    <>
      <KpiCaixaCard
        titulo="Entrou no Mês"
        valor={indicadores?.entrou_no_mes ?? 0}
        detalhe={`Falta receber: ${formatCurrency(indicadores?.falta_receber ?? 0)}`}
        icone={ArrowDownLeft}
        tom="positivo"
        isLoading={isLoading}
      />
      <KpiCaixaCard
        titulo="Saiu no Mês"
        valor={indicadores?.saiu_no_mes ?? 0}
        detalhe={`Falta pagar: ${formatCurrency(indicadores?.falta_pagar ?? 0)}`}
        icone={ArrowUpRight}
        isLoading={isLoading}
      />
      <KpiCaixaCard
        titulo="Resultado do Mês"
        valor={resultado}
        detalhe="Entrou − saiu"
        icone={Scale}
        tom={obterTomPorSinal(resultado)}
        isLoading={isLoading}
      />
      <KpiCaixaCard
        titulo="Saldo Previsto no Fim do Mês"
        valor={saldoPrevisto}
        detalhe="Saldo + falta receber − falta pagar"
        icone={TrendingUp}
        tom={obterTomSaldo(saldoPrevisto)}
        isLoading={isLoading}
      />
    </>
  );
}
