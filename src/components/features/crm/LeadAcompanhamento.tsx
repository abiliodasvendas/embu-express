import { useEffect, useState } from "react";
import { NativeSelect } from "@/components/ui/native-select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Banner } from "@/components/ui/Banner";
import { LeadQualquer, LeadTipoConfig, motivoDoLead, paraInputDataHora, rotuloMotivo, rotuloStatus } from "@/hooks/business/leadCrmHelper";
import { LeadStatus, UsuarioResumo } from "@/types/crm";

interface LeadAcompanhamentoProps {
  lead: LeadQualquer;
  config: LeadTipoConfig;
  responsaveis: UsuarioResumo[];
  podeEditar: boolean;
  isSalvando: boolean;
  onStatusChange: (status: LeadStatus) => void;
  onResponsavelChange: (responsavelId: string) => void;
  onProximoContatoChange: (valor: string) => void;
}

export function LeadAcompanhamento({
  lead,
  config,
  responsaveis,
  podeEditar,
  isSalvando,
  onStatusChange,
  onResponsavelChange,
  onProximoContatoChange,
}: LeadAcompanhamentoProps) {
  const proximoContatoSalvo = paraInputDataHora(lead.proximo_contato_em);
  const [proximoContato, setProximoContato] = useState(proximoContatoSalvo);
  const motivo = rotuloMotivo(config, motivoDoLead(lead));
  const bloqueado = !podeEditar || isSalvando;

  useEffect(() => setProximoContato(proximoContatoSalvo), [proximoContatoSalvo]);

  const responsavelForaDaLista = lead.responsavel && !responsaveis.some((r) => r.id === lead.responsavel?.id);

  return (
    <div className="space-y-3">
      <div className={cn("grid grid-cols-1 gap-3", config.usaProximoContato ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <NativeSelect
            value={lead.status}
            onChange={(e) => onStatusChange(e.target.value as LeadStatus)}
            disabled={bloqueado}
            className="h-11 rounded-[14px] font-semibold"
          >
            {config.funil.map((status) => (
              <option key={status} value={status}>{rotuloStatus(config, status)}</option>
            ))}
          </NativeSelect>
        </div>
        <div className="space-y-1.5">
          <Label>Responsável</Label>
          <NativeSelect
            value={lead.responsavel_id ?? ""}
            onChange={(e) => onResponsavelChange(e.target.value)}
            disabled={bloqueado}
            className="h-11 rounded-[14px]"
          >
            <option value="">Sem responsável</option>
            {responsavelForaDaLista && lead.responsavel && (
              <option value={lead.responsavel.id}>{lead.responsavel.nome_completo}</option>
            )}
            {responsaveis.map((r) => (
              <option key={r.id} value={r.id}>{r.nome_completo}</option>
            ))}
          </NativeSelect>
        </div>
        {config.usaProximoContato && (
        <div className="space-y-1.5">
          <Label>Próximo contato</Label>
          <Input
            type="datetime-local"
            value={proximoContato}
            onChange={(e) => setProximoContato(e.target.value)}
            onBlur={() => proximoContato !== proximoContatoSalvo && onProximoContatoChange(proximoContato)}
            disabled={bloqueado}
            className="h-11 rounded-[14px]"
          />
        </div>
        )}
      </div>
      {motivo && lead.status === config.statusComMotivo && (
        <Banner variant="warning" title={`Motivo: ${motivo}`} />
      )}
    </div>
  );
}
