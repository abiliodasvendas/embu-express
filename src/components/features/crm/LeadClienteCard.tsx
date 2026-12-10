import { rotuloEntregasDia, rotuloSegmento } from "@/hooks/business/leadCrmHelper";
import { formatarTelefone } from "@/utils/formatters/phone";
import { LeadCardRodape } from "./LeadCardRodape";
import { LeadCliente } from "@/types/crm";

export function LeadClienteCard({ lead }: { lead: LeadCliente }) {
  return (
    <>
      <h4 className="font-bold text-foreground text-sm leading-snug line-clamp-1">{lead.empresa}</h4>
      <p className="text-xs text-muted-foreground line-clamp-1">{lead.nome} • {formatarTelefone(lead.telefone)}</p>
      <p className="text-xs text-muted-foreground line-clamp-1">
        {[rotuloSegmento(lead.segmento), lead.entregas_dia && `${rotuloEntregasDia(lead.entregas_dia)} entregas/dia`].filter(Boolean).join(" • ") || "-"}
      </p>
      <LeadCardRodape lead={lead} />
    </>
  );
}
