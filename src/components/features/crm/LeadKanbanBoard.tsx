import { DragEvent, ReactNode, useState } from "react";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LeadQualquer, LeadTipoConfig, rotuloStatus } from "@/hooks/business/leadCrmHelper";
import { LeadStatus } from "@/types/crm";

const DRAG_LEAD_ID = "leadId";

interface LeadKanbanBoardProps<L extends LeadQualquer> {
  config: LeadTipoConfig;
  leadsPorStatus: Record<string, L[]>;
  podeEditar: boolean;
  isMovendo: boolean;
  isFetching?: boolean;
  renderCard: (lead: L) => ReactNode;
  onAbrir: (leadId: string) => void;
  onMover: (leadId: string, status: LeadStatus) => void;
}

export function LeadKanbanBoard<L extends LeadQualquer>({
  config,
  leadsPorStatus,
  podeEditar,
  isMovendo,
  isFetching = false,
  renderCard,
  onAbrir,
  onMover,
}: LeadKanbanBoardProps<L>) {
  const [colunaAlvo, setColunaAlvo] = useState<LeadStatus | null>(null);

  const handleDragOver = (e: DragEvent, status: LeadStatus) => {
    if (!podeEditar) return;
    e.preventDefault();
    setColunaAlvo(status);
  };

  const handleDrop = (e: DragEvent, status: LeadStatus) => {
    setColunaAlvo(null);
    if (!podeEditar) return;
    const leadId = e.dataTransfer.getData(DRAG_LEAD_ID);
    if (leadId) onMover(leadId, status);
  };

  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-2 transition-opacity duration-200", isFetching && "opacity-60")}>
      {config.colunasKanban.map((status) => {
        const leads = leadsPorStatus[status] ?? [];
        return (
          <div
            key={status}
            onDragOver={(e) => handleDragOver(e, status)}
            onDragLeave={() => setColunaAlvo(null)}
            onDrop={(e) => handleDrop(e, status)}
            className={cn(
              "w-72 shrink-0 rounded-[24px] border border-border bg-card shadow-xs p-3 flex flex-col min-h-[520px] max-h-[calc(100vh-260px)] transition-colors",
              colunaAlvo === status && "border-primary bg-primary/5",
              isMovendo && "opacity-60"
            )}
          >
            <div className="flex items-center justify-between mb-3 px-1 shrink-0">
              <span className="font-bold text-sm text-foreground">{rotuloStatus(config, status)}</span>
              <div className="flex items-center gap-1.5">
                {isMovendo && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
                <Badge variant="secondary" className="bg-muted text-foreground border border-border text-xs font-bold px-2 py-0.5 rounded-full shadow-none">
                  {leads.length}
                </Badge>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2.5 [scrollbar-width:thin]">
              {leads.length ? (
                leads.map((lead) => (
                  <div
                    key={lead.id}
                    draggable={podeEditar}
                    onDragStart={(e) => e.dataTransfer.setData(DRAG_LEAD_ID, lead.id)}
                    onClick={() => onAbrir(lead.id)}
                    className={cn(
                      "bg-card rounded-[18px] border border-border p-3 hover:shadow-sm hover:border-border/80 transition-all cursor-pointer text-left",
                      podeEditar && "active:cursor-grabbing"
                    )}
                  >
                    {renderCard(lead)}
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center py-10 text-center text-muted-foreground text-xs font-medium border border-dashed border-border/80 rounded-[18px] bg-muted/20">
                  Nenhum lead
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
