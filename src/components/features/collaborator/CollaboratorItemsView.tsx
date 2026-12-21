import { UnifiedEmptyState } from "@/components/empty/UnifiedEmptyState";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCollaboratorItemsViewModel } from "@/hooks/ui/collaborator";
import { History, Loader2, Package, Plus, RotateCcw } from "lucide-react";
import { ReactNode } from "react";
import { ItensAlocadosTable } from "./items/ItensAlocadosTable";
import { ItensDevolvidosTable } from "./items/ItensDevolvidosTable";

interface CollaboratorItemsViewProps {
  colaboradorId: string;
}

interface SecaoItensProps {
  icon: ReactNode;
  titulo: string;
  descricao: string;
  acoes?: ReactNode;
  children: ReactNode;
}

function SecaoItens({ icon, titulo, descricao, acoes, children }: SecaoItensProps) {
  return (
    <Card className="border border-border shadow-xs rounded-[24px] flex flex-col pt-4 bg-card">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-6 pt-8 px-8 gap-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <div className="h-10 w-10 rounded-[14px] bg-primary/10 flex items-center justify-center shrink-0 text-primary">
            {icon}
          </div>
          <div>
            <span className="block text-foreground font-bold">{titulo}</span>
            <span className="text-xs text-muted-foreground font-medium mt-0.5">{descricao}</span>
          </div>
        </CardTitle>
        {acoes && <div className="flex flex-wrap items-center gap-2">{acoes}</div>}
      </CardHeader>
      <CardContent className="p-8 flex-1">{children}</CardContent>
    </Card>
  );
}

export function CollaboratorItemsView({ colaboradorId }: CollaboratorItemsViewProps) {
  const vm = useCollaboratorItemsViewModel(colaboradorId);

  if (vm.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-2 bg-card rounded-[24px] border border-border shadow-xs">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground font-medium">Buscando itens do colaborador...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SecaoItens
        icon={<Package className="h-5 w-5" />}
        titulo="Itens Alocados"
        descricao="Equipamentos e materiais sob a responsabilidade do colaborador."
        acoes={
          <>
            {vm.emAberto.length > 0 && (
              <Button
                variant="outline"
                onClick={vm.abrirDevolverTodos}
                className="rounded-[14px] flex items-center gap-1.5 font-semibold h-10 px-3.5 select-none"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Devolver Todos</span>
              </Button>
            )}
            <Button
              onClick={vm.abrirAlocar}
              className="rounded-[14px] flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-primary-foreground font-semibold h-10 px-4 shadow-xs select-none"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Alocar Item</span>
            </Button>
          </>
        }
      >
        {vm.emAberto.length > 0 ? (
          <ItensAlocadosTable alocacoes={vm.emAberto} onDevolver={vm.abrirDevolver} />
        ) : (
          <UnifiedEmptyState
            icon={Package}
            title="Nenhum item alocado"
            description="Este colaborador não possui nenhum item alocado no momento."
          />
        )}
      </SecaoItens>

      <SecaoItens
        icon={<History className="h-5 w-5" />}
        titulo="Histórico de Devolvidos"
        descricao="Itens que o colaborador já devolveu."
      >
        {vm.devolvidas.length > 0 ? (
          <ItensDevolvidosTable
            alocacoes={vm.devolvidas}
            onDesfazer={vm.confirmarDesfazerDevolucao}
            isDesfazendo={vm.isDesfazendo}
          />
        ) : (
          <UnifiedEmptyState
            icon={History}
            title="Nenhuma devolução registrada"
            description="As devoluções deste colaborador aparecerão aqui."
          />
        )}
      </SecaoItens>
    </div>
  );
}
