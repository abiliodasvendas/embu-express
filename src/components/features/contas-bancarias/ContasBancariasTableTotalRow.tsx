import { ResumoCaixaContas } from "@/types/database";
import { formatCurrency } from "@/utils/formatters/currency";
import { cn } from "@/lib/utils";

interface ContasBancariasTableTotalRowProps {
  resumo: ResumoCaixaContas;
}

export function ContasBancariasTableTotalRow({ resumo }: ContasBancariasTableTotalRowProps) {
  const isSaldoNegativo = resumo.saldo_atual < 0;

  return (
    <tr className="bg-muted/40 border-t border-border">
      <td className="py-3.5 px-4">
        <span className="font-bold text-xs sm:text-sm text-foreground block">Total</span>
        <p className="text-xs text-muted-foreground">Sem transferências entre contas</p>
      </td>
      <td className="py-3.5 px-4" />
      <td className="py-3.5 px-4" />

      <td className="py-3.5 px-4 text-right whitespace-nowrap">
        <span className="text-xs sm:text-sm font-bold tabular-nums text-foreground block">
          {formatCurrency(resumo.entrou_no_mes)}
        </span>
        <span className="text-[11px] text-muted-foreground tabular-nums block">
          Falta: {formatCurrency(resumo.falta_receber)}
        </span>
      </td>

      <td className="py-3.5 px-4 text-right whitespace-nowrap">
        <span className="text-xs sm:text-sm font-bold tabular-nums text-foreground block">
          {formatCurrency(resumo.saiu_no_mes)}
        </span>
        <span className="text-[11px] text-muted-foreground tabular-nums block">
          Falta: {formatCurrency(resumo.falta_pagar)}
        </span>
      </td>

      <td className="py-3.5 px-4 text-right whitespace-nowrap">
        <span
          className={cn(
            "text-xs sm:text-sm font-bold tabular-nums block",
            isSaldoNegativo ? "text-rose-600 dark:text-rose-400" : "text-foreground"
          )}
        >
          {formatCurrency(resumo.saldo_atual)}
        </span>
      </td>

      <td className="py-3.5 px-4 text-right whitespace-nowrap">
        <span className="text-xs sm:text-sm font-bold tabular-nums text-foreground block">
          {formatCurrency(resumo.saldo_previsto_fim_mes)}
        </span>
      </td>

      <td className="py-3.5 px-4" />
    </tr>
  );
}
