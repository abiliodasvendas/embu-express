import { formatarTotalAlocados, formatarTotalNaoDevolvidos } from "@/hooks/business/alocacaoItemHelper";
import { cn } from "@/lib/utils";

const PILL_CLASSNAME = "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border whitespace-nowrap";

export function TotalAlocadosPill({ total = 0 }: { total?: number }) {
  return (
    <span
      className={cn(
        PILL_CLASSNAME,
        total > 0 ? "bg-muted/80 text-foreground border-border" : "bg-muted/40 text-muted-foreground border-border"
      )}
    >
      {formatarTotalAlocados(total)}
    </span>
  );
}

export function TotalNaoDevolvidosPill({ total = 0, ocultarSeZero = false }: { total?: number; ocultarSeZero?: boolean }) {
  if (total === 0) {
    return ocultarSeZero ? null : <span className="text-xs text-muted-foreground/40">-</span>;
  }

  return (
    <span className={cn(PILL_CLASSNAME, "bg-amber-50 text-amber-700 border-amber-100")}>
      {formatarTotalNaoDevolvidos(total)}
    </span>
  );
}
