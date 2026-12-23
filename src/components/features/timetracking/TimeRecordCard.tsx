import { ActionsDropdown } from "@/components/common/ActionsDropdown";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { PONTO_STATUS_UI_CONFIG } from "@/config/ponto-ui";
import { cn } from "@/lib/utils";
import { RegistroPonto } from "@/types/database";
import { ActionItem } from "@/types/actions";
import { ManagementStatus } from "@/types/enums";
import { formatMinutes, formatTime } from "@/utils/ponto";
import { ChevronDown, Clock, Lock } from "lucide-react";
import { messages } from "@/constants/messages";
import { ResumoTentativasTurno } from "@/types/ponto-bloqueio";
import { interpolarMensagem } from "@/utils/string";

interface TimeRecordCardProps {
  record: RegistroPonto;
  isExpanded: boolean;
  onExpandedChange: (isExpanded: boolean) => void;
  onDetails?: (r: RegistroPonto) => void;
  actions?: ActionItem[];
  showActions?: boolean;
  showClient?: boolean;
  isInicioBloqueado?: boolean;
  resumoTentativas?: ResumoTentativasTurno | null;
}

export function TimeRecordCard({
  record,
  isExpanded,
  onExpandedChange,
  onDetails,
  actions = [],
  showActions = true,
  showClient = false,
  isInicioBloqueado = false,
  resumoTentativas = null
}: TimeRecordCardProps) {
  const config = PONTO_STATUS_UI_CONFIG[record.situacao];
  const isSemAtividade = record.situacao === ManagementStatus.ABSENT;

  const initials = record.usuario?.nome_completo
    ? record.usuario.nome_completo
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "--";

  return (
    <Collapsible
      open={isExpanded}
      onOpenChange={onExpandedChange}
      onClick={() => showActions && onDetails?.(record)}
      className={cn(
        "rounded-[20px] sm:rounded-[24px] border border-border bg-card shadow-xs transition-all flex flex-col p-4 pl-5 relative group overflow-hidden",
        showActions && onDetails ? "cursor-pointer hover:border-foreground/20 hover:shadow-sm" : "cursor-default"
      )}
    >
      <div className={cn("absolute left-0 top-0 bottom-0 w-1.5", config.borderSide)} />

      <div className="flex items-stretch justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="h-10 w-10 rounded-[14px] border border-border shrink-0">
            <AvatarImage src={record.usuario?.foto_url} className="rounded-[14px] object-cover" />
            <AvatarFallback className={cn("rounded-[14px] text-xs font-bold uppercase", config.color, config.bg)}>
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h3 title={record.usuario?.nome_completo} className="font-semibold text-sm text-foreground leading-snug truncate">
              {record.usuario?.nome_completo}
            </h3>
            <div className="flex flex-col gap-0.5 mt-0.5">
              {showClient && record.cliente?.nome_fantasia && (
                <p className="text-[10px] font-semibold text-foreground/80 uppercase tracking-wide truncate">
                  {record.cliente.nome_fantasia}
                </p>
              )}
              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                {record.detalhes_calculo?.entrada?.turno_base?.substring(0, 5) || "--:--"} - {record.detalhes_calculo?.saida?.turno_base?.substring(0, 5) || "--:--"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between shrink-0" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-1.5">
            <div className="flex flex-col items-end gap-1">
              <Badge className={cn("text-[9px] uppercase font-bold px-2 py-0.5 rounded-[8px] border-none shrink-0", config.bg, config.color)}>
                {config.label}
              </Badge>
              {record.ausencia_manual && isSemAtividade && !isInicioBloqueado && (
                <Badge variant="outline" className="text-[9px] font-semibold bg-muted text-muted-foreground border-border px-1.5 py-0.5 rounded-[6px] shrink-0">
                  {messages.ponto.bloqueio.seloManual}
                </Badge>
              )}
              {isInicioBloqueado && isSemAtividade && (
                <Badge className="text-[9px] font-semibold bg-foreground text-background border-none px-1.5 py-0.5 rounded-[6px] shrink-0 gap-1">
                  <Lock className="h-2.5 w-2.5" />
                  {messages.ponto.bloqueio.seloBloqueado}
                </Badge>
              )}
            </div>
            {showActions && actions.length > 0 && <ActionsDropdown actions={actions} />}
          </div>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-8 p-0 rounded-[10px] text-muted-foreground hover:text-foreground"
              aria-label={isExpanded ? messages.ponto.labels.ocultarHorarios : messages.ponto.labels.verHorarios}
            >
              <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} />
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>

      <CollapsibleContent>
        <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-3">
          <div className="space-y-0.5">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Entrada</p>
            <p className={cn("text-base font-semibold font-mono leading-none", record.entrada_hora ? "text-foreground" : "text-muted-foreground/60")}>
              {record.entrada_hora ? formatTime(record.entrada_hora) : (isSemAtividade ? messages.ponto.labels.ausencia : "Pendente")}
            </p>
          </div>
          <div className="space-y-0.5 text-right">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Saída</p>
            <p className={cn("text-base font-semibold font-mono leading-none", record.saida_hora ? "text-foreground" : "text-muted-foreground/60")}>
              {record.saida_hora ? formatTime(record.saida_hora) : "--:--"}
            </p>
          </div>
        </div>

        {record.entrada_hora && record.saida_hora && (
          <div className="rounded-[14px] bg-muted/40 border border-border/60 p-2.5 flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold font-mono text-foreground">
                {record.detalhes_calculo?.resumo?.horas_trabalhadas || "00:00"}
              </span>
            </div>
            {record.saldo_minutos !== undefined && record.saldo_minutos !== null && (
              <span
                className={cn(
                  "text-xs font-bold font-mono",
                  record.saldo_minutos >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                )}
              >
                {formatMinutes(record.saldo_minutos, true)}
              </span>
            )}
          </div>
        )}
      </CollapsibleContent>

      {resumoTentativas && (
        <div className="rounded-[14px] bg-destructive/10 border border-destructive/20 px-2.5 py-1.5 mt-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-destructive">
            {interpolarMensagem(messages.ponto.bloqueio.seloTentativas, {
              quantidade: resumoTentativas.quantidade,
              hora: formatTime(resumoTentativas.ultimaTentativaEm)
            })}
          </p>
        </div>
      )}
    </Collapsible>
  );
}
