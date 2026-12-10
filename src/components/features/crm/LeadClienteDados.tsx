import { LeadInfoGrid } from "./LeadInfoGrid";
import { LeadCliente } from "@/types/crm";

export function LeadClienteDados({ lead }: { lead: LeadCliente }) {
  return (
    <div className="space-y-3">
      <LeadInfoGrid
        itens={[
          { label: "Empresa", valor: lead.empresa },
          { label: "Segmento", valor: lead.segmento },
          { label: "Entregas por dia", valor: lead.entregas_dia },
          { label: "Região", valor: lead.area },
        ]}
      />
      {lead.observacoes && (
        <div className="rounded-[14px] border border-border bg-muted/20 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Observações do formulário</p>
          <p className="text-sm text-foreground whitespace-pre-wrap">{lead.observacoes}</p>
        </div>
      )}
    </div>
  );
}
