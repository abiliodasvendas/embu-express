import { Badge } from "@/components/ui/badge";
import { ColaboradorItem } from "@/types/database";
import { Package } from "lucide-react";

export const TABLE_HEAD_CLASSNAME = "px-4 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider";

export function ItemNomeCell({ alocacao }: { alocacao: ColaboradorItem }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <div className="bg-muted text-muted-foreground group-hover:bg-muted/80 group-hover:text-foreground w-9 h-9 rounded-[14px] flex items-center justify-center transition-colors shrink-0">
        <Package className="w-4 h-4" />
      </div>
      <p className="font-bold text-foreground text-sm leading-tight truncate max-w-[220px]">
        {alocacao.item?.nome}
      </p>
    </div>
  );
}

export function CategoriaBadge({ alocacao }: { alocacao: ColaboradorItem }) {
  return (
    <Badge variant="outline" className="text-xs border-border text-muted-foreground font-semibold uppercase shadow-none">
      {alocacao.item?.categoria?.nome || "Sem Categoria"}
    </Badge>
  );
}

export function ObservacaoTexto({ texto }: { texto?: string | null }) {
  if (!texto) return <span className="text-xs text-muted-foreground/40">-</span>;

  return (
    <p className="text-xs text-muted-foreground font-medium italic truncate max-w-[200px]" title={texto}>
      "{texto}"
    </p>
  );
}

export function DataInfo({ label, data }: { label: string; data: string }) {
  return (
    <p className="text-xs text-muted-foreground font-medium">
      {label} <span className="text-foreground font-semibold">{data}</span>
    </p>
  );
}
