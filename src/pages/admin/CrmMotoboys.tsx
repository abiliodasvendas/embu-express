import { formatarTelefone } from "@/utils/formatters/phone";
import { Bike } from "lucide-react";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { LeadKanbanBoard } from "@/components/features/crm/LeadKanbanBoard";
import { LeadMotoboyCard } from "@/components/features/crm/LeadMotoboyCard";
import { LeadColuna, LeadsTabela } from "@/components/features/crm/LeadsTabela";
import { CRM_FIELD_CLASS, LeadsToolbar } from "@/components/features/crm/LeadsToolbar";
import { LeadsPaginaConteudo } from "@/components/features/crm/LeadsPaginaConteudo";
import { useLeadsPageViewModel, useResponsaveisLead } from "@/hooks/ui/crm";
import { rotuloSimNao } from "@/hooks/business/leadCrmHelper";
import { LeadMotoboy } from "@/types/crm";
import { LeadMotoboyStatus, LeadTipo, MOTO_PROPRIEDADE_LABELS, MotoPropriedade } from "@/types/enums";

const TITULO = "CRM de Motoboys";
const OPCAO_TODOS = "";
const CNH_SIM = "true";
const CNH_NAO = "false";

const COLUNAS: LeadColuna<LeadMotoboy>[] = [
  { titulo: "Nome", render: (lead) => <span className="font-bold text-foreground text-sm">{lead.nome}</span> },
  { titulo: "Telefone", render: (lead) => <span className="text-muted-foreground">{formatarTelefone(lead.telefone)}</span> },
  {
    titulo: "Cidade / bairro",
    render: (lead) => (
      <span className="text-muted-foreground">
        {[lead.cidade, lead.bairro].filter(Boolean).join(" • ") || "-"}
      </span>
    ),
  },
  {
    titulo: "Moto",
    render: (lead) => (
      <span className="text-muted-foreground">
        {lead.moto_propria ? MOTO_PROPRIEDADE_LABELS[lead.moto_propria as MotoPropriedade] : "-"}
      </span>
    ),
  },
  { titulo: "CNH em dia", render: (lead) => <span className="text-muted-foreground">{rotuloSimNao(lead.cnh_em_dia)}</span> },
];

export default function CrmMotoboys() {
  const vm = useLeadsPageViewModel(LeadTipo.MOTOBOY, TITULO);
  const responsaveis = useResponsaveisLead();
  const leads = vm.leads as LeadMotoboy[];

  return (
    <LeadsPaginaConteudo
      icone={Bike}
      titulo={TITULO}
      subtitulo="Cadastros do Trabalhe Conosco, do primeiro contato à contratação"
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
          onStatusChange={(status) => vm.atualizarFiltro("status", status as LeadMotoboyStatus | undefined)}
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
            placeholder="Cidade ou bairro"
            value={vm.filtros.cidade ?? ""}
            onChange={(e) => vm.atualizarFiltro("cidade", e.target.value || undefined)}
            className={`w-full lg:w-40 ${CRM_FIELD_CLASS}`}
          />
          <NativeSelect
            value={vm.filtros.moto_propria ?? OPCAO_TODOS}
            onChange={(e) => vm.atualizarFiltro("moto_propria", (e.target.value || undefined) as MotoPropriedade | undefined)}
            wrapperClassName="w-full lg:w-40"
            className={CRM_FIELD_CLASS}
          >
            <option value={OPCAO_TODOS}>Moto: todas</option>
            {Object.values(MotoPropriedade).map((valor) => (
              <option key={valor} value={valor}>{MOTO_PROPRIEDADE_LABELS[valor]}</option>
            ))}
          </NativeSelect>
          <NativeSelect
            value={vm.filtros.cnh_em_dia === undefined ? OPCAO_TODOS : String(vm.filtros.cnh_em_dia)}
            onChange={(e) => vm.atualizarFiltro("cnh_em_dia", e.target.value ? e.target.value === CNH_SIM : undefined)}
            wrapperClassName="w-full lg:w-40"
            className={CRM_FIELD_CLASS}
          >
            <option value={OPCAO_TODOS}>CNH: todas</option>
            <option value={CNH_SIM}>CNH em dia</option>
            <option value={CNH_NAO}>CNH irregular</option>
          </NativeSelect>
        </LeadsToolbar>
      }
      kanban={
        <LeadKanbanBoard
          config={vm.config}
          leadsPorStatus={vm.leadsPorStatus as Record<string, LeadMotoboy[]>}
          podeEditar={vm.podeEditar}
          isMovendo={vm.isMovendo}
          isFetching={vm.isFetching}
          renderCard={(lead) => <LeadMotoboyCard lead={lead} />}
          onAbrir={vm.abrirLead}
          onMover={vm.moverLead}
        />
      }
      lista={
        <LeadsTabela
          config={vm.config}
          icone={Bike}
          leads={leads}
          colunas={COLUNAS}
          isFetching={vm.isFetching}
          hasActiveFilters={vm.hasActiveFilters}
          onLimparFiltros={vm.limparFiltros}
          renderMobileCard={(lead) => <LeadMotoboyCard lead={lead} />}
          onAbrir={vm.abrirLead}
        />
      }
    />
  );
}
