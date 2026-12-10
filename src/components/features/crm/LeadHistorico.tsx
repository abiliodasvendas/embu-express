import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { LeadTipoConfig, rotuloStatus } from "@/hooks/business/leadCrmHelper";
import { LeadHistorico as LeadHistoricoItem } from "@/types/crm";
import { LEAD_HISTORICO_TIPO_LABELS, LEAD_ORIGEM_LABELS, LeadHistoricoTipo, LeadOrigem } from "@/types/enums";

interface LeadHistoricoProps {
  historico: LeadHistoricoItem[];
  config: LeadTipoConfig;
  origemLead?: string;
  podeEditar: boolean;
  nota: string;
  setNota: (valor: string) => void;
  isSalvandoNota: boolean;
  onAdicionarNota: () => void;
}

function tituloEvento(item: LeadHistoricoItem, config: LeadTipoConfig): string {
  if (item.tipo === LeadHistoricoTipo.MUDANCA_STATUS && item.status_novo) {
    const anterior = item.status_anterior ? `${rotuloStatus(config, item.status_anterior)} → ` : "";
    return `${anterior}${rotuloStatus(config, item.status_novo)}`;
  }
  return LEAD_HISTORICO_TIPO_LABELS[item.tipo as LeadHistoricoTipo] ?? item.tipo;
}

/** Eventos sem usuário vêm do site ou da importação das planilhas. */
function autorSemUsuario(item: LeadHistoricoItem, origemLead?: string): string {
  if (origemLead === LeadOrigem.IMPORTACAO && item.tipo !== LeadHistoricoTipo.NOVO_CADASTRO_SITE) {
    return LEAD_ORIGEM_LABELS[LeadOrigem.IMPORTACAO];
  }
  return LEAD_ORIGEM_LABELS[LeadOrigem.SITE];
}

export function LeadHistorico({ historico, config, origemLead, podeEditar, nota, setNota, isSalvandoNota, onAdicionarNota }: LeadHistoricoProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-foreground">Histórico</h3>

      {podeEditar && (
        <div className="flex gap-2 items-end">
          <Textarea
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            placeholder="Ex.: mandei mensagem no WhatsApp, aguardando resposta"
            rows={2}
            className="rounded-[14px] flex-1"
          />
          <Button onClick={onAdicionarNota} disabled={!nota.trim() || isSalvandoNota} className="h-11 rounded-[14px] gap-2">
            <Send className="h-4 w-4" />
            Anotar
          </Button>
        </div>
      )}

      <ol className="space-y-2">
        {historico.map((item) => (
          <li key={item.id} className="rounded-[14px] border border-border px-3 py-2 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">{tituloEvento(item, config)}</span>
              <span className="shrink-0">
                {item.usuario?.nome_completo ?? autorSemUsuario(item, origemLead)} • {format(new Date(item.created_at), "dd/MM/yyyy HH:mm", { locale: ptBR })}
              </span>
            </div>
            {item.texto && <p className="text-sm text-foreground whitespace-pre-wrap">{item.texto}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
