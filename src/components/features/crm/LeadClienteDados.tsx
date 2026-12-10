import { LeadInfoGrid } from "./LeadInfoGrid";
import { rotuloEntregasDia, rotuloSegmento, rotuloSimNao } from "@/hooks/business/leadCrmHelper";
import { LeadCliente } from "@/types/crm";
import { DIA_SEMANA_LABELS, DiaSemana, RAIO_ENTREGA_LABELS, RaioEntrega } from "@/types/enums";
import { formatCurrency } from "@/utils/formatters/currency";

const horaCurta = (horario: string | null) => horario?.slice(0, 5) ?? null;

function faixaHorario(inicio: string | null, fim: string | null) {
  if (!inicio && !fim) return null;
  return `${horaCurta(inicio) ?? "?"} às ${horaCurta(fim) ?? "?"}`;
}

function entregadoresAtuais(lead: LeadCliente) {
  if (lead.tem_entregador === null) return null;
  if (!lead.tem_entregador) return "Não";
  return lead.qtd_entregadores ? `Sim, ${lead.qtd_entregadores}` : rotuloSimNao(true);
}

export function LeadClienteDados({ lead }: { lead: LeadCliente }) {
  return (
    <div className="space-y-3">
      <LeadInfoGrid
        itens={[
          { label: "Empresa", valor: lead.empresa },
          { label: "Segmento", valor: rotuloSegmento(lead.segmento) },
          { label: "Entregas por dia", valor: rotuloEntregasDia(lead.entregas_dia) },
          { label: "Endereço da loja", valor: lead.endereco },
          // "Região" veio do formulário antigo; leads novos trazem o endereço completo.
          ...(lead.area ? [{ label: "Região", valor: lead.area }] : []),
          { label: "Dias de atendimento", valor: lead.dias_semana?.map((dia) => DIA_SEMANA_LABELS[dia as DiaSemana] ?? dia).join(", ") },
          { label: "Horário com entregador", valor: faixaHorario(lead.horario_atendimento_inicio, lead.horario_atendimento_fim) },
          { label: "Último pedido", valor: horaCurta(lead.horario_ultimo_pedido) },
          { label: "Raio de entrega", valor: lead.raio_entrega ? RAIO_ENTREGA_LABELS[lead.raio_entrega as RaioEntrega] : null },
          { label: "Já tem entregador", valor: entregadoresAtuais(lead) },
          { label: "Taxa de entrega", valor: lead.taxa_entrega !== null ? formatCurrency(lead.taxa_entrega) : null },
          { label: "Como soube", valor: lead.como_soube },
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
