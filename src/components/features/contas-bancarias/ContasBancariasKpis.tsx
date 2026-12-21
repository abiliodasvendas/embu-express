import { Landmark } from "lucide-react";
import { ResumoCaixaContas } from "@/types/database";
import { obterTomSaldo } from "@/hooks/business/caixaHelper";
import { KpiCaixaCard } from "@/components/features/financeiro/caixa/KpiCaixaCard";
import { IndicadoresCaixaCards } from "@/components/features/financeiro/caixa/IndicadoresCaixaCards";

interface ContasBancariasKpisProps {
  resumo?: ResumoCaixaContas;
  isLoading?: boolean;
}

export function ContasBancariasKpis({ resumo, isLoading = false }: ContasBancariasKpisProps) {
  const carregando = isLoading || !resumo;
  const totalContas = resumo?.total_contas ?? 0;
  const saldoAtual = resumo?.saldo_atual ?? 0;

  return (
    <div className="-mx-4 sm:mx-0 px-4 sm:px-0 flex gap-3 overflow-x-auto [scrollbar-width:none] pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
      <KpiCaixaCard
        titulo="Saldo em Conta"
        valor={saldoAtual}
        detalhe={`${totalContas} ${totalContas === 1 ? "conta ativa" : "contas ativas"}`}
        icone={Landmark}
        tom={obterTomSaldo(saldoAtual)}
        isLoading={carregando}
      />
      <IndicadoresCaixaCards indicadores={resumo} isLoading={carregando} />
    </div>
  );
}
