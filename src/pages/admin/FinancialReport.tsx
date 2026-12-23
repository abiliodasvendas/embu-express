import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLayout } from "@/contexts/LayoutContext";
import { PERMISSIONS } from "@/constants/permissions.enum";
import { useCollaborators, useFinancialReportViewModel, usePermissions } from "@/hooks";
import { useUrlState } from "@/hooks/ui/useUrlState";
import { FinancialReportView } from "@/components/features/financeiro/FinancialReportView";
import {
  FechamentoHeader,
  FechamentoGeralTab,
  FechamentoIndividualTab,
} from "@/components/features/financeiro/fechamento";
import { LayoutDashboard, User } from "lucide-react";

export function FinancialReport() {
  const { setPageTitle } = useLayout();
  const [, setSearchParams] = useSearchParams();
  const vm = useFinancialReportViewModel();
  const [activeTab, setActiveTab] = useUrlState<string>({
    key: "tab",
    defaultValue: "geral",
  });

  useEffect(() => {
    setPageTitle("Fechamento Financeiro");
  }, [setPageTitle]);

  const { can } = usePermissions();
  const { data: collaboratorsResponse } = useCollaborators(
    { all: true },
    { enabled: vm.canViewAll && can(PERMISSIONS.USUARIOS.VER) },
  );
  const collaborators = useMemo(() => {
    if (!collaboratorsResponse) return [];
    if (Array.isArray(collaboratorsResponse)) return collaboratorsResponse;
    return (collaboratorsResponse as { data?: unknown[] }).data || [];
  }, [collaboratorsResponse]);

  const selectedCollaboratorObj = useMemo(() => {
    if (!vm.usuarioId) return undefined;
    return (collaborators as Array<{ id?: unknown; nome_completo?: string }>).find(
      (c) => String(c.id) === String(vm.usuarioId),
    );
  }, [collaborators, vm.usuarioId]);

  const resolvedColaboradorNome =
    vm.colaboradorNome || selectedCollaboratorObj?.nome_completo;

  const handleSelectColaborador = (colaboradorId: string) => {
    setSearchParams(
      (prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.set("usuario", colaboradorId);
        newParams.set("tab", "detalhado");
        return newParams;
      },
      { replace: true },
    );
  };

  return (
    <div className="space-y-6 pb-24">
      <FechamentoHeader
        selectedMes={vm.filters.selectedMes}
        selectedAno={vm.filters.selectedAno}
        onMesChange={vm.setMonth}
        onAnoChange={vm.setYear}
      />

      {vm.canViewAll ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="h-11 p-1 bg-muted/70 rounded-[18px] border border-border gap-1 w-full sm:w-auto inline-flex items-center overflow-x-auto [scrollbar-width:none]">
            <TabsTrigger value="geral">
              <LayoutDashboard className="h-4 w-4" />
              <span>Visão Geral</span>
            </TabsTrigger>
            <TabsTrigger value="detalhado">
              <User className="h-4 w-4" />
              <span>Detalhamento Individual</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="geral" className="space-y-6 outline-none">
            <FechamentoGeralTab
              selectedMes={vm.filters.selectedMes}
              selectedAno={vm.filters.selectedAno}
              onSelectColaborador={handleSelectColaborador}
            />
          </TabsContent>

          <TabsContent value="detalhado" className="space-y-6 outline-none">
            <FechamentoIndividualTab
              collaborators={collaborators}
              selectedUsuario={vm.filters.selectedUsuario || "todos"}
              onSelectUsuario={(val) => vm.setUsuario(val)}
              usuarioId={vm.usuarioId}
              colaboradorNome={resolvedColaboradorNome}
              selectedMonth={vm.filters.selectedMes}
              selectedYear={vm.filters.selectedAno}
            />
          </TabsContent>
        </Tabs>
      ) : (
        <FinancialReportView
          usuarioId={vm.usuarioId}
          colaboradorNome={resolvedColaboradorNome}
          selectedMonth={vm.filters.selectedMes}
          selectedYear={vm.filters.selectedAno}
        />
      )}
    </div>
  );
}

export default FinancialReport;
