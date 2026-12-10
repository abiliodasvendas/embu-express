import { formatarTelefone } from "@/utils/formatters/phone";
import { Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LeadKanbanBoard } from "@/components/features/crm/LeadKanbanBoard";
import { LeadClienteCard } from "@/components/features/crm/LeadClienteCard";
import { LeadColuna, LeadsTabela } from "@/components/features/crm/LeadsTabela";
import { CRM_FIELD_CLASS, LeadsToolbar } from "@/components/features/crm/LeadsToolbar";
import { LeadsPaginaConteudo } from "@/components/features/crm/LeadsPaginaConteudo";
import { rotuloEntregasDia, rotuloSegmento } from "@/hooks/business/leadCrmHelper";
import { useLeadsPageViewModel, useResponsaveisLead } from "@/hooks/ui/crm";
import { LeadCliente } from "@/types/crm";
import { LeadClienteStatus, LeadTipo } from "@/types/enums";

const TITULO = "CRM de Clientes";

const COLUNAS: LeadColuna<LeadCliente>[] = [
  { titulo: "Empresa", render: (lead) => <span className="font-bold text-foreground text-sm">{lead.empresa}</span> },
  { titulo: "Contato", render: (lead) => <span className="text-muted-foreground">{lead.nome}</span> },
  { titulo: "Telefone", render: (lead) => <span className="text-muted-foreground">{formatarTelefone(lead.telefone)}</span> },
  { titulo: "Segmento", render: (lead) => <span className="text-muted-foreground">{rotuloSegmento(lead.segmento) ?? "-"}</span> },
  { titulo: "Entregas/dia", render: (lead) => <span className="text-muted-foreground">{rotuloEntregasDia(lead.entregas_dia) ?? "-"}</span> },
];

export default function CrmClientes() {
  const vm = useLeadsPageViewModel(LeadTipo.CLIENTE, TITULO);
  const responsaveis = useResponsaveisLead();
  const leads = vm.leads as LeadCliente[];

  return (
    <LeadsPaginaConteudo
      icone={Store}
      titulo={TITULO}
      subtitulo="Pedidos de orçamento do site, do primeiro contato ao fechamento"
      visao={vm.visao}
      isLoading={vm.isLoading}
      isActionLoading={vm.isMovendo}
      onRefresh={vm.refetch}
      toolbar={
        <LeadsToolbar
          config={vm.config}
          visao={vm.visao}
          onVisaoChange={vm.setVisao}
          busca={vm.busca}
          onBuscaChange={vm.setBusca}
          status={vm.filtros.status}
          onStatusChange={(status) => vm.atualizarFiltro("status", status as LeadClienteStatus | undefined)}
          responsavelId={vm.filtros.responsavel_id}
          responsaveis={responsaveis}
          onResponsavelChange={(id) => vm.atualizarFiltro("responsavel_id", id)}
          apenasAtrasados={vm.filtros.apenas_atrasados}
          onApenasAtrasadosChange={(valor) => vm.atualizarFiltro("apenas_atrasados", valor)}
          hasActiveFilters={vm.hasActiveFilters}
          activeFiltersCount={vm.activeFiltersCount}
          onLimpar={vm.limparFiltros}
        >
          <Input
            placeholder="Segmento"
            value={vm.filtros.segmento ?? ""}
            onChange={(e) => vm.atualizarFiltro("segmento", e.target.value || undefined)}
            className={`w-full lg:w-40 ${CRM_FIELD_CLASS}`}
          />
        </LeadsToolbar>
      }
      kanban={
        <LeadKanbanBoard
          config={vm.config}
          leadsPorStatus={vm.leadsPorStatus as Record<string, LeadCliente[]>}
          podeEditar={vm.podeEditar}
          isMovendo={vm.isMovendo}
          isFetching={vm.isFetching}
          renderCard={(lead) => <LeadClienteCard lead={lead} />}
          onAbrir={vm.abrirLead}
          onMover={vm.moverLead}
        />
      }
      lista={
        <LeadsTabela
          config={vm.config}
          icone={Store}
          leads={leads}
          colunas={COLUNAS}
          isFetching={vm.isFetching}
          hasActiveFilters={vm.hasActiveFilters}
          onLimparFiltros={vm.limparFiltros}
          renderMobileCard={(lead) => <LeadClienteCard lead={lead} />}
          onAbrir={vm.abrirLead}
        />
      }
    />
  );
}
