import { ElementType } from "react";
import { formatCurrency } from "@/utils/formatters/currency";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { TomValorCaixa } from "@/hooks/business/caixaHelper";

interface KpiCaixaCardProps {
  titulo: string;
  valor: number;
  detalhe: string;
  icone: ElementType;
  tom?: TomValorCaixa;
  isLoading: boolean;
}

const CLASSES_ICONE: Record<TomValorCaixa, string> = {
  positivo: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400",
  negativo: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400",
  neutro: "bg-muted/70 border-border text-foreground",
};

const CLASSES_VALOR: Record<TomValorCaixa, string> = {
  positivo: "text-emerald-600 dark:text-emerald-400",
  negativo: "text-rose-600 dark:text-rose-400",
  neutro: "text-foreground",
};

export function KpiCaixaCard({ titulo, valor, detalhe, icone: Icone, tom = "neutro", isLoading }: KpiCaixaCardProps) {
  return (
    <div className="min-w-[200px] sm:min-w-0 flex-1 rounded-[20px] sm:rounded-[24px] border border-border bg-card p-4 sm:p-5 shadow-xs">
      <div className="flex items-center gap-3.5">
        <div className={cn("w-10 h-10 rounded-[14px] border flex items-center justify-center shrink-0", CLASSES_ICONE[tom])}>
          <Icone className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-muted-foreground truncate">{titulo}</p>
          {isLoading ? (
            <>
              <Skeleton className="h-7 w-28 rounded-[8px] mt-1" />
              <Skeleton className="h-3.5 w-24 rounded-[6px] mt-1.5" />
            </>
          ) : (
            <>
              <h2 className={cn("text-xl sm:text-2xl font-bold tracking-tight mt-0.5 truncate", CLASSES_VALOR[tom])}>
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
