import { ElementType } from "react";
import { formatCurrency } from "@/utils/formatters/currency";
import { Skeleton } from "@/components/ui/skeleton";
import { Landmark, TrendingUp, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResumoCaixaContas } from "@/types/database";

interface ContasBancariasKpisProps {
  resumo?: ResumoCaixaContas;
  isLoading?: boolean;
}

interface KpiCaixaCardProps {
  titulo: string;
  valor: number;
  detalhe: string;
  icone: ElementType;
  destaque?: "positivo" | "negativo";
  isLoading: boolean;
}

function KpiCaixaCard({ titulo, valor, detalhe, icone: Icone, destaque, isLoading }: KpiCaixaCardProps) {
  return (
    <div className="min-w-[200px] sm:min-w-0 flex-1 rounded-[20px] sm:rounded-[24px] border border-border bg-card p-4 sm:p-5 shadow-xs">
      <div className="flex items-center gap-3.5">
        <div
          className={cn(
            "w-10 h-10 rounded-[14px] border flex items-center justify-center shrink-0",
            destaque === "positivo"
              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400"
              : "bg-muted/70 border-border text-foreground"
          )}
        >
          <Icone className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{titulo}</p>
          {isLoading ? (
            <>
              <Skeleton className="h-7 w-28 rounded-[8px] mt-1" />
              <Skeleton className="h-3.5 w-24 rounded-[6px] mt-1.5" />
            </>
          ) : (
            <>
              <h2
                className={cn(
                  "text-xl sm:text-2xl font-bold tracking-tight mt-0.5 truncate",
                  destaque === "positivo" && "text-emerald-600 dark:text-emerald-400",
                  destaque === "negativo" && "text-rose-600 dark:text-rose-400",
                  !destaque && "text-foreground"
                )}
              >
                {formatCurrency(valor)}
              </h2>
              <p className="text-[11px] text-muted-foreground mt-1 truncate">{detalhe}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContasBancariasKpis({ resumo, isLoading = false }: ContasBancariasKpisProps) {
  const carregando = isLoading || !resumo;
  const totalContas = resumo?.total_contas ?? 0;

  return (
    <div className="-mx-4 sm:mx-0 px-4 sm:px-0 flex gap-3 overflow-x-auto [scrollbar-width:none] pb-1 sm:grid sm:grid-cols-4">
      <KpiCaixaCard
        titulo="Saldo em Conta"
        valor={resumo?.saldo_atual ?? 0}
        detalhe={`${totalContas} ${totalContas === 1 ? "conta ativa" : "contas ativas"}`}
        icone={Landmark}
        destaque={resumo && resumo.saldo_atual < 0 ? "negativo" : undefined}
        isLoading={carregando}
      />
      <KpiCaixaCard
        titulo="Saldo Previsto no Fim do Mês"
        valor={resumo?.saldo_previsto_fim_mes ?? 0}
        detalhe="Saldo + falta receber − falta pagar"
        icone={TrendingUp}
        destaque={resumo && resumo.saldo_previsto_fim_mes < 0 ? "negativo" : undefined}
        isLoading={carregando}
      />
      <KpiCaixaCard
        titulo="Entrou no Mês"
        valor={resumo?.entrou_no_mes ?? 0}
        detalhe={`Falta receber: ${formatCurrency(resumo?.falta_receber ?? 0)}`}
        icone={ArrowDownLeft}
        destaque="positivo"
        isLoading={carregando}
      />
      <KpiCaixaCard
        titulo="Saiu no Mês"
        valor={resumo?.saiu_no_mes ?? 0}
        detalhe={`Falta pagar: ${formatCurrency(resumo?.falta_pagar ?? 0)}`}
        icone={ArrowUpRight}
        isLoading={carregando}
      />
    </div>
  );
}
