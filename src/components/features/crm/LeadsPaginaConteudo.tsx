import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";
import { PullToRefreshWrapper } from "@/components/navigation/PullToRefreshWrapper";
import { ListSkeleton } from "@/components/skeletons";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { Skeleton } from "@/components/ui/skeleton";
import { LeadVisao } from "@/constants/crm.constants";

interface LeadsPaginaConteudoProps {
  icone: LucideIcon;
  titulo: string;
  subtitulo: string;
  toolbar: ReactNode;
  visao: LeadVisao;
  isLoading: boolean;
  isActionLoading?: boolean;
  onRefresh: () => Promise<unknown>;
  kanban: ReactNode;
  lista: ReactNode;
}

export function LeadsPaginaConteudo({
  icone: Icone,
  titulo,
  subtitulo,
  toolbar,
  visao,
  isLoading,
  isActionLoading = false,
  onRefresh,
  kanban,
  lista,
}: LeadsPaginaConteudoProps) {
  return (
    <>
      <PullToRefreshWrapper onRefresh={async () => { await onRefresh(); }}>
        <div className="space-y-6 w-full animate-in fade-in duration-300 pb-12">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-[14px] bg-muted/70 text-foreground border border-border flex items-center justify-center shrink-0">
              <Icone className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">{titulo}</h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{subtitulo}</p>
            </div>
          </div>

          {toolbar}

          {isLoading ? (
            visao === LeadVisao.LISTA ? (
              <ListSkeleton />
            ) : (
              <div className="flex gap-4 overflow-hidden">
                {[1, 2, 3, 4].map((indice) => (
                  <Skeleton key={indice} className="h-[520px] w-72 shrink-0 rounded-[24px] bg-muted/50" />
                ))}
              </div>
            )
          ) : visao === LeadVisao.KANBAN ? (
            kanban
          ) : (
            lista
          )}
        </div>
      </PullToRefreshWrapper>

      <LoadingOverlay active={isActionLoading} text="Processando..." />
    </>
  );
}
