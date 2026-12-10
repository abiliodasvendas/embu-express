import { formatarTelefone } from "@/utils/formatters/phone";
import { LeadCardRodape } from "./LeadCardRodape";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LeadMotoboy } from "@/types/crm";
import { MOTO_PROPRIEDADE_LABELS, MotoPropriedade } from "@/types/enums";

export function LeadMotoboyCard({ lead }: { lead: LeadMotoboy }) {
  const moto = lead.moto_propria ? MOTO_PROPRIEDADE_LABELS[lead.moto_propria as MotoPropriedade] : null;
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-bold text-foreground text-sm leading-snug line-clamp-1">{lead.nome}</h4>
        {lead.cnh_em_dia !== null && (
          <Badge
            variant="secondary"
            className={cn(
              "shrink-0 text-[9px] font-bold uppercase tracking-wider rounded-[8px] px-1.5 py-0.5 border",
              lead.cnh_em_dia ? "bg-emerald-50 text-emerald-700 border-emerald-200/70" : "bg-rose-50 text-rose-700 border-rose-200/70"
            )}
          >
            {lead.cnh_em_dia ? "CNH ok" : "Sem CNH"}
          </Badge>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{formatarTelefone(lead.telefone)}</p>
      <p className="text-xs text-muted-foreground line-clamp-1">
        {[lead.cidade, lead.bairro].filter(Boolean).join(" • ") || "Sem cidade"}
        {moto && ` • Moto ${moto.toLowerCase()}`}
      </p>
      <LeadCardRodape lead={lead} />
    </>
  );
}
