import { CircleDollarSign, Clock } from "lucide-react";
import { DayConfigCard } from "../cards/DayConfigCard";
import { MoneyConfigCard } from "../cards/MoneyConfigCard";
import { PercentConfigCard } from "../cards/PercentConfigCard";
import type { ConfigItem } from "@/hooks/ui/configuracoes";

interface FinanceiroTabProps {
  configSalarios?: ConfigItem;
  configVales?: ConfigItem;
  configFeriado?: ConfigItem;
  configConvenioLimite?: ConfigItem;
  onSave: (chave: string, valor: string) => void;
  isSaving: (chave: string) => boolean;
}

export function FinanceiroTab({
  configSalarios,
  configVales,
  configFeriado,
  configConvenioLimite,
  onSave,
  isSaving,
}: FinanceiroTabProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {configSalarios && (
        <DayConfigCard
          config={configSalarios}
          onSave={(valor) => onSave(configSalarios.chave, valor)}
          isSaving={isSaving(configSalarios.chave)}
          title="Dia de Pagamento dos Contratos"
          description="Dia padrão do mês previsto para pagamento do saldo líquido dos contratos do mês anterior."
          example="Ex: Se definido como 7, o fluxo de caixa projeta a saída dos contratos no dia 07 do mês."
          icon={CircleDollarSign}
        />
      )}

      {configVales && (
        <DayConfigCard
          config={configVales}
          onSave={(valor) => onSave(configVales.chave, valor)}
          isSaving={isSaving(configVales.chave)}
          title="Dia do Adiantamento de Serviço Prestado"
          description="Dia padrão do mês previsto para pagamento do adiantamento de serviço prestado."
          example="Ex: Se definido como 20 (ou 15), o adiantamento será projetado para este dia no fluxo de caixa."
          icon={Clock}
        />
      )}

      {configFeriado && (
        <MoneyConfigCard
          config={configFeriado}
          onSave={(valor) => onSave(configFeriado.chave, valor)}
          isSaving={isSaving(configFeriado.chave)}
        />
      )}

      {configConvenioLimite && (
        <PercentConfigCard
          config={configConvenioLimite}
          onSave={(valor) => onSave(configConvenioLimite.chave, valor)}
          isSaving={isSaving(configConvenioLimite.chave)}
        />
      )}
    </div>
  );
}
