import { ReactNode } from "react";

export interface LeadInfoItem {
  label: string;
  valor: ReactNode;
}

export function LeadInfoGrid({ itens }: { itens: LeadInfoItem[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {itens.map((item) => (
        <div key={item.label} className="rounded-[14px] border border-border bg-muted/20 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
          <p className="text-sm font-medium text-foreground break-words">{item.valor || "-"}</p>
        </div>
      ))}
    </div>
  );
}
