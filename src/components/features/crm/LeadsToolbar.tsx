import { ReactNode, useState } from "react";
import { Check, KanbanSquare, List, ListFilter, RotateCcw, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LeadVisao } from "@/constants/crm.constants";
import { LeadTipoConfig, rotuloStatus } from "@/hooks/business/leadCrmHelper";
import { safeCloseDialog } from "@/hooks/ui/useDialogClose";
import { cn } from "@/lib/utils";
import { LeadStatus, UsuarioResumo } from "@/types/crm";

const OPCAO_TODOS = "";

export const CRM_FIELD_CLASS = "h-11 rounded-[18px] bg-card border-border shadow-xs text-xs font-medium";

interface LeadsToolbarProps {
  config: LeadTipoConfig;
  visao: LeadVisao;
  onVisaoChange: (visao: LeadVisao) => void;
  busca: string;
  onBuscaChange: (valor: string) => void;
  status?: LeadStatus;
  onStatusChange: (status?: LeadStatus) => void;
  responsavelId?: string;
  responsaveis: UsuarioResumo[];
  onResponsavelChange: (responsavelId?: string) => void;
  apenasAtrasados?: boolean;
  onApenasAtrasadosChange: (valor?: boolean) => void;
  hasActiveFilters: boolean;
  activeFiltersCount: number;
  onLimpar: () => void;
  children?: ReactNode;
}

export function LeadsToolbar(props: LeadsToolbarProps) {
  const {
    config,
    visao,
    busca,
    status,
    responsavelId,
    apenasAtrasados,
    hasActiveFilters,
    activeFiltersCount,
  } = props;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleCloseDrawer = () => safeCloseDialog(() => setIsDrawerOpen(false));

  const handleClearFromDrawer = () => {
    props.onLimpar();
    handleCloseDrawer();
  };

  const renderBusca = (placeholder: string) => (
    <div className="relative flex-1">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        placeholder={placeholder}
        value={busca}
        onChange={(e) => props.onBuscaChange(e.target.value)}
        className={`pl-10 pr-9 ${CRM_FIELD_CLASS}`}
      />
      {busca && (
        <button
          type="button"
          onClick={() => props.onBuscaChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded-full transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );

  const renderTabsVisao = (fullWidth = false) => (
    <Tabs value={visao} onValueChange={(valor) => props.onVisaoChange(valor as LeadVisao)} className={fullWidth ? "w-full" : undefined}>
      <TabsList className={cn("bg-muted/50 p-1 rounded-[18px] border border-border/40 h-11", fullWidth && "w-full grid grid-cols-2")}>
        <TabsTrigger value={LeadVisao.KANBAN} className="rounded-[14px] gap-1.5 text-xs font-semibold">
          <KanbanSquare className="h-4 w-4" /> Kanban
        </TabsTrigger>
        <TabsTrigger value={LeadVisao.LISTA} className="rounded-[14px] gap-1.5 text-xs font-semibold">
          <List className="h-4 w-4" /> Lista
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );

  const renderFiltrosSecundarios = (isMobileLayout: boolean) => (
    <>
      {visao === LeadVisao.LISTA && (
        <div className={isMobileLayout ? "space-y-1.5" : undefined}>
          {isMobileLayout && <label className="text-xs font-semibold text-foreground">Status</label>}
          <NativeSelect
            value={status ?? OPCAO_TODOS}
            onChange={(e) => props.onStatusChange((e.target.value || undefined) as LeadStatus | undefined)}
            className={cn(CRM_FIELD_CLASS, isMobileLayout ? "w-full rounded-[16px]" : "w-48")}
          >
            <option value={OPCAO_TODOS}>Todos os status</option>
            {config.funil.map((item) => (
              <option key={item} value={item}>{rotuloStatus(config, item)}</option>
            ))}
          </NativeSelect>
        </div>
      )}

      <div className={isMobileLayout ? "space-y-1.5" : undefined}>
        {isMobileLayout && <label className="text-xs font-semibold text-foreground">Responsável</label>}
        <NativeSelect
          value={responsavelId ?? OPCAO_TODOS}
          onChange={(e) => props.onResponsavelChange(e.target.value || undefined)}
          className={cn(CRM_FIELD_CLASS, isMobileLayout ? "w-full rounded-[16px]" : "w-48")}
        >
          <option value={OPCAO_TODOS}>Todos os responsáveis</option>
          {props.responsaveis.map((r) => (
            <option key={r.id} value={r.id}>{r.nome_completo}</option>
          ))}
        </NativeSelect>
      </div>

      {props.children}

      {config.usaProximoContato && (
      <Button
        type="button"
        variant={apenasAtrasados ? "default" : "outline"}
        onClick={() => props.onApenasAtrasadosChange(apenasAtrasados ? undefined : true)}
        className={cn(
          "h-11 rounded-[18px] text-xs font-medium shadow-xs",
          !apenasAtrasados && "bg-card border-border text-foreground hover:bg-surface-alt",
          isMobileLayout && "w-full rounded-[16px]"
        )}
      >
        Contato atrasado
      </Button>
      )}
    </>
  );

  return (
    <div className="space-y-3 w-full">
      <div className="hidden lg:block space-y-3">
        <div className="flex items-center gap-3">
          {renderBusca("Buscar por nome, telefone...")}
          {renderTabsVisao()}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {renderFiltrosSecundarios(false)}
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={props.onLimpar}
              className="h-8 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground px-3"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
              Limpar Filtros
            </Button>
          </div>
        )}
      </div>

      <div className="lg:hidden space-y-2.5">
        <div className="flex items-center gap-2">
          {renderBusca("Buscar leads...")}

          <Drawer open={isDrawerOpen} onOpenChange={(open) => (open ? setIsDrawerOpen(true) : handleCloseDrawer())}>
            <DrawerTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-11 px-3.5 rounded-[18px] border-border bg-card font-medium text-xs shadow-xs relative shrink-0"
              >
                <ListFilter className="h-4 w-4 mr-1.5" />
                <span>Filtros</span>
                {activeFiltersCount > 0 && (
                  <span className="ml-1.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </DrawerTrigger>

            <DrawerContent className="max-h-[85vh] flex flex-col p-0">
              <DrawerHeader className="text-left border-b border-border p-4 px-6">
                <DrawerTitle className="text-base font-bold">Filtros de Busca</DrawerTitle>
                <DrawerDescription className="text-xs text-muted-foreground">
                  Refine os leads por etapa, responsável ou critérios específicos.
                </DrawerDescription>
              </DrawerHeader>

              <div className="p-6 space-y-4 overflow-y-auto flex-1">
                {renderFiltrosSecundarios(true)}
              </div>

              <div className="p-4 px-6 border-t border-border flex items-center gap-3 bg-surface-alt/40 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClearFromDrawer}
                  className="flex-1 h-11 rounded-[18px] font-semibold text-xs border-border"
                >
                  Limpar
                </Button>
                <Button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="flex-1 h-11 rounded-[18px] bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-xs shadow-xs"
                >
                  <Check className="h-4 w-4 mr-1.5" />
                  Aplicar
                </Button>
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        {renderTabsVisao(true)}
      </div>
    </div>
  );
}
