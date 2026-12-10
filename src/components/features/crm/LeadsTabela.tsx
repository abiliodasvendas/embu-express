import { ReactNode } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LucideIcon, RotateCcw } from "lucide-react";
import { ResponsiveDataList } from "@/components/common/ResponsiveDataList";
import { UnifiedEmptyState } from "@/components/empty/UnifiedEmptyState";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  LeadQualquer,
  LeadTipoConfig,
  classeStatusLead,
  contatoAtrasado,
  rotuloStatus,
} from "@/hooks/business/leadCrmHelper";

export interface LeadColuna<L> {
  titulo: string;
  render: (lead: L) => ReactNode;
}

interface LeadsTabelaProps<L extends LeadQualquer> {
  config: LeadTipoConfig;
  icone: LucideIcon;
  leads: L[];
  colunas: LeadColuna<L>[];
  isFetching?: boolean;
  hasActiveFilters: boolean;
  onLimparFiltros?: () => void;
  renderMobileCard: (lead: L) => ReactNode;
  onAbrir: (leadId: string) => void;
}

const HEAD_CLASS = "px-6 py-3.5 text-xs font-bold text-muted-foreground uppercase tracking-wider";

export function LeadsTabela<L extends LeadQualquer>({
  config,
  icone,
  leads,
  colunas,
  isFetching = false,
  hasActiveFilters,
  onLimparFiltros,
  renderMobileCard,
  onAbrir,
}: LeadsTabelaProps<L>) {
  if (leads.length === 0) {
    return (
      <UnifiedEmptyState
        icon={icone}
        title="Nenhum lead encontrado"
        description={
          hasActiveFilters
            ? "Nenhum lead corresponde aos filtros aplicados. Tente ajustar ou limpar os filtros."
            : `Ainda não há leads de ${config.nomeSingular} cadastrados.`
        }
        action={
          hasActiveFilters && onLimparFiltros
            ? {
                label: "Limpar filtros",
                onClick: onLimparFiltros,
                icon: RotateCcw,
                variant: "neutral",
              }
            : undefined
        }
      />
    );
  }

  return (
    <ResponsiveDataList
      data={leads}
      mobileContainerClassName={cn(
        "space-y-3 transition-opacity duration-200",
        isFetching && "opacity-50 pointer-events-none"
      )}
      mobileItemRenderer={(lead) => (
        <div
          key={lead.id}
          onClick={() => onAbrir(lead.id)}
          className="bg-card rounded-2xl shadow-xs border border-border p-4 active:scale-[0.99] transition-all cursor-pointer space-y-2.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">{renderMobileCard(lead)}</div>
            <Badge
              variant="outline"
              className={cn(
                "shrink-0 font-semibold text-[11px] rounded-[8px] whitespace-nowrap",
                classeStatusLead(lead.status)
              )}
            >
              {rotuloStatus(config, lead.status)}
            </Badge>
          </div>
        </div>
      )}
    >
      <div className="relative rounded-3xl border border-border bg-card shadow-xs overflow-hidden">
        {isFetching && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-surface-alt overflow-hidden z-20">
            <div className="h-full bg-primary w-full animate-pulse" />
          </div>
        )}
        <div className={cn("transition-opacity duration-200", isFetching && "opacity-50 pointer-events-none")}>
          <Table>
            <TableHeader className="bg-surface-alt/60">
              <TableRow className="border-b border-border hover:bg-transparent">
                <TableHead className="py-3.5 pl-6 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Data
                </TableHead>
                {colunas.map((coluna) => (
                  <TableHead key={coluna.titulo} className={HEAD_CLASS}>
                    {coluna.titulo}
                  </TableHead>
                ))}
                <TableHead className={HEAD_CLASS}>Status</TableHead>
                <TableHead className={HEAD_CLASS}>Responsável</TableHead>
                {config.usaProximoContato && <TableHead className={HEAD_CLASS}>Próximo contato</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/60">
              {leads.map((lead) => (
                <TableRow
                  key={lead.id}
                  onClick={() => onAbrir(lead.id)}
                  className="cursor-pointer hover:bg-primary/[0.04] active:bg-primary/[0.08] transition-colors duration-150"
                >
                  <TableCell className="py-3.5 pl-6 align-middle whitespace-nowrap text-xs text-muted-foreground">
                    {format(new Date(lead.created_at), "dd/MM/yy HH:mm", { locale: ptBR })}
                  </TableCell>
                  {colunas.map((coluna) => (
                    <TableCell key={coluna.titulo} className="px-6 py-3.5 align-middle text-xs">
                      {coluna.render(lead)}
                    </TableCell>
                  ))}
                  <TableCell className="px-6 py-3.5 align-middle">
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-semibold text-[11px] rounded-[8px] whitespace-nowrap",
                        classeStatusLead(lead.status)
                      )}
                    >
                      {rotuloStatus(config, lead.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-3.5 align-middle text-xs text-muted-foreground">
                    {lead.responsavel?.nome_completo ?? "-"}
                  </TableCell>
                  {config.usaProximoContato && (
                  <TableCell
                    className={cn(
                      "px-6 py-3.5 align-middle text-xs whitespace-nowrap",
                      contatoAtrasado(lead.proximo_contato_em)
                        ? "text-destructive font-semibold"
                        : "text-muted-foreground"
                    )}
                  >
                    {lead.proximo_contato_em
                      ? format(new Date(lead.proximo_contato_em), "dd/MM HH:mm", { locale: ptBR })
                      : "-"}
                  </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </ResponsiveDataList>
  );
}
