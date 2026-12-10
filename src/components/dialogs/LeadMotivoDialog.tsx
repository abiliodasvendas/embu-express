import { useState } from "react";
import { XCircle } from "lucide-react";
import { BaseDialog } from "@/components/ui/BaseDialog";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { safeCloseDialog } from "@/hooks/ui/useDialogClose";
import { useMudarStatusLead } from "@/hooks/api/useLeadMutations";
import { LEAD_TIPO_CONFIG, rotuloStatus } from "@/hooks/business/leadCrmHelper";
import { LeadTipo } from "@/types/enums";
import { LeadMotivo } from "@/types/crm";

interface LeadMotivoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipo: LeadTipo;
  leadId: string;
  leadNome: string;
  onSuccess?: () => void;
}

export function LeadMotivoDialog({ open, onOpenChange, tipo, leadId, leadNome, onSuccess }: LeadMotivoDialogProps) {
  const config = LEAD_TIPO_CONFIG[tipo];
  const mudarStatus = useMudarStatusLead(tipo);
  const [motivo, setMotivo] = useState<LeadMotivo | "">("");
  const [texto, setTexto] = useState("");
  const titulo = rotuloStatus(config, config.statusComMotivo);

  const handleClose = () => safeCloseDialog(() => onOpenChange(false));

  const handleConfirmar = async () => {
    if (!motivo) return;
    await mudarStatus.mutateAsync({
      id: leadId,
      payload: { status: config.statusComMotivo, motivo, texto: texto.trim() || undefined },
    });
    onSuccess?.();
    handleClose();
  };

  return (
    <BaseDialog open={open} onOpenChange={(val) => !val && handleClose()} maxWidth="md">
      <BaseDialog.Header
        icon={<XCircle className="h-5 w-5 text-foreground" />}
        title={`Marcar como ${titulo.toLowerCase()}`}
        subtitle={leadNome}
        onClose={handleClose}
      />
      <BaseDialog.Body className="space-y-4">
        <div className="space-y-1.5">
          <Label>Motivo</Label>
          <NativeSelect value={motivo} onChange={(e) => setMotivo(e.target.value as LeadMotivo)} className="h-11 rounded-[14px]">
            <option value="">Selecione o motivo</option>
            {Object.entries(config.motivoLabels).map(([valor, label]) => (
              <option key={valor} value={valor}>{label}</option>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-1.5">
          <Label>Observação (opcional)</Label>
          <Textarea value={texto} onChange={(e) => setTexto(e.target.value)} rows={3} className="rounded-[14px]" />
        </div>
      </BaseDialog.Body>
      <BaseDialog.Footer>
        <BaseDialog.Action variant="secondary" label="Cancelar" onClick={handleClose} />
        <BaseDialog.Action
          variant="destructive"
          label="Confirmar"
          onClick={handleConfirmar}
          disabled={!motivo}
          isLoading={mudarStatus.isPending}
        />
      </BaseDialog.Footer>
    </BaseDialog>
  );
}

export default LeadMotivoDialog;
