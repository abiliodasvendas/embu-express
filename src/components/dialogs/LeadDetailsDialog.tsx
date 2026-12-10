import { formatarTelefone } from "@/utils/formatters/phone";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { MessageCircle, UserRound } from "lucide-react";
import { BaseDialog } from "@/components/ui/BaseDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { LeadAcompanhamento } from "@/components/features/crm/LeadAcompanhamento";
import { LeadClienteDados } from "@/components/features/crm/LeadClienteDados";
import { LeadHistorico } from "@/components/features/crm/LeadHistorico";
import { LeadMotoboyDados } from "@/components/features/crm/LeadMotoboyDados";
import { safeCloseDialog } from "@/hooks/ui/useDialogClose";
import { useLeadDetailsViewModel } from "@/hooks/ui/crm";
import { linkWhatsApp, tituloLead } from "@/hooks/business/leadCrmHelper";
import { LEAD_ORIGEM_LABELS, LeadOrigem, LeadTipo } from "@/types/enums";
import { LeadCliente, LeadMotoboy } from "@/types/crm";

interface LeadDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipo: LeadTipo;
  leadId: string;
}

export function LeadDetailsDialog({ open, onOpenChange, tipo, leadId }: LeadDetailsDialogProps) {
  const vm = useLeadDetailsViewModel(tipo, leadId);
  const handleClose = () => safeCloseDialog(() => onOpenChange(false));
  const lead = vm.lead;

  return (
    <BaseDialog open={open} onOpenChange={(val) => !val && handleClose()} maxWidth="3xl">
      <BaseDialog.Header
        icon={<UserRound className="h-5 w-5 text-foreground" />}
        title={lead ? tituloLead(lead) : "Carregando..."}
        subtitle={
          lead
            ? `${LEAD_ORIGEM_LABELS[lead.origem as LeadOrigem] ?? lead.origem} • ${format(new Date(lead.created_at), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}`
            : undefined
        }
        onClose={handleClose}
      />
      <BaseDialog.Body className="space-y-5">
        {vm.isLoading || !lead ? (
          <div className="space-y-3">
            <Skeleton className="h-11 w-full rounded-[14px]" />
            <Skeleton className="h-24 w-full rounded-[14px]" />
            <Skeleton className="h-40 w-full rounded-[14px]" />
          </div>
        ) : (
          <>
            <a
              href={linkWhatsApp(lead.telefone_normalizado)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[14px] border border-border px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
            >
              <MessageCircle className="h-4 w-4" />
              {formatarTelefone(lead.telefone)}
            </a>

            <LeadAcompanhamento
              lead={lead}
              config={vm.config}
              responsaveis={vm.responsaveis}
              podeEditar={vm.podeEditar}
              isSalvando={vm.isSalvando}
              onStatusChange={vm.handleStatusChange}
              onResponsavelChange={vm.handleResponsavelChange}
              onProximoContatoChange={vm.handleProximoContatoChange}
            />

            {tipo === LeadTipo.MOTOBOY ? (
              <LeadMotoboyDados lead={lead as LeadMotoboy} />
            ) : (
              <LeadClienteDados lead={lead as LeadCliente} />
            )}

            <LeadHistorico
              historico={vm.historico}
              config={vm.config}
              origemLead={vm.lead?.origem}
              podeEditar={vm.podeEditar}
              nota={vm.nota}
              setNota={vm.setNota}
              isSalvandoNota={vm.isSalvandoNota}
              onAdicionarNota={vm.handleAdicionarNota}
            />
          </>
        )}
      </BaseDialog.Body>
    </BaseDialog>
  );
}

export default LeadDetailsDialog;
