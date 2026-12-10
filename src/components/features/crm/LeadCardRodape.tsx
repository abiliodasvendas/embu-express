import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";
import { LeadQualquer, contatoAtrasado } from "@/hooks/business/leadCrmHelper";

export function LeadCardRodape({ lead }: { lead: LeadQualquer }) {
  const atrasado = contatoAtrasado(lead.proximo_contato_em);
  return (
    <div className="flex items-center justify-between gap-2 pt-2 mt-2 border-t border-border/40 text-[10px] text-muted-foreground">
      <span className="truncate">
        {lead.responsavel ? lead.responsavel.nome_completo.trim().split(" ")[0] : "Sem responsável"}
        {" • "}
        {formatDistanceToNow(new Date(lead.created_at), { locale: ptBR, addSuffix: true })}
      </span>
      {lead.proximo_contato_em && (
        <span className={cn("flex items-center gap-1 shrink-0 font-semibold", atrasado && "text-destructive")}>
          <CalendarClock className="h-3 w-3" />
          {format(new Date(lead.proximo_contato_em), "dd/MM HH:mm", { locale: ptBR })}
        </span>
      )}
    </div>
  );
}
