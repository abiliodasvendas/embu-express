import { LeadInfoGrid } from "./LeadInfoGrid";
import { rotuloSimNao } from "@/hooks/business/leadCrmHelper";
import { LeadMotoboy } from "@/types/crm";
import { MOTO_PROPRIEDADE_LABELS, MotoPropriedade } from "@/types/enums";

export function LeadMotoboyDados({ lead }: { lead: LeadMotoboy }) {
  return (
    <LeadInfoGrid
      itens={[
        { label: "Idade", valor: lead.idade },
        { label: "Cidade", valor: lead.cidade },
        { label: "Bairro", valor: lead.bairro },
        { label: "Moto", valor: [lead.modelo_moto, lead.ano_moto].filter(Boolean).join(" • ") },
        { label: "Moto própria", valor: lead.moto_propria ? MOTO_PROPRIEDADE_LABELS[lead.moto_propria as MotoPropriedade] : null },
        { label: "CNH em dia", valor: rotuloSimNao(lead.cnh_em_dia) },
        { label: "Documento em dia", valor: rotuloSimNao(lead.doc_em_dia) },
        { label: "Manutenção em dia", valor: rotuloSimNao(lead.manutencao_em_dia) },
        { label: "Como soube", valor: lead.como_soube },
      ]}
    />
  );
}
