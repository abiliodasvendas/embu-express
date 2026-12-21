import { PrintReportHeader } from "@/components/common/PrintReportHeader";
import { agruparOcorrenciasPorMes, isOcorrenciaSaida } from "@/hooks/business/occurrencePrintHelper";
import { formatPeriodoLabel, Periodo } from "@/hooks/business/periodoHelper";
import { cn } from "@/lib/utils";
import { Ocorrencia } from "@/types/database";
import { formatDateToBR } from "@/utils/formatters/date";
import { formatCurrency } from "@/utils/formatters/currency";

interface OccurrencePrintSectionProps {
  ocorrencias: Ocorrencia[];
  periodo: Periodo;
  colaboradorNome?: string;
  cpf?: string;
}

const formatValorOcorrencia = (ocorrencia: Ocorrencia): string => {
  if (!ocorrencia.impacto_financeiro) return "—";
  const sinal = isOcorrenciaSaida(ocorrencia) ? "−" : "+";
  return `${sinal} ${formatCurrency(ocorrencia.valor ?? 0)}`;
};

export function OccurrencePrintSection({
  ocorrencias,
  periodo,
  colaboradorNome,
  cpf,
}: OccurrencePrintSectionProps) {
  const meses = agruparOcorrenciasPorMes(ocorrencias);

  return (
    <>
      <PrintReportHeader
        titulo="Relatório de Ocorrências"
        colaboradorNome={colaboradorNome}
        cpf={cpf}
        referencia={formatPeriodoLabel(periodo)}
      />

      <div className="hidden print:block space-y-5 text-gray-900">
        {meses.length === 0 && (
          <p className="text-xs text-gray-500">Nenhuma ocorrência no período.</p>
        )}

        {meses.map((mes) => (
          <section key={mes.chave} className="break-inside-avoid-page">
            <h2 className="text-sm font-black uppercase tracking-wide border-b border-gray-300 pb-1 mb-2">
              {mes.titulo}
            </h2>
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="text-left text-[9px] uppercase text-gray-500">
                  <th className="py-1 pr-2 w-[70px] font-bold">Data</th>
                  <th className="py-1 pr-2 w-[130px] font-bold">Categoria</th>
                  <th className="py-1 pr-2 font-bold">Descrição</th>
                  <th className="py-1 w-[100px] text-right font-bold">Valor</th>
                </tr>
              </thead>
              <tbody>
                {mes.ocorrencias.map((ocorrencia) => (
                  <tr key={ocorrencia.id} className="border-t border-gray-200 align-top break-inside-avoid">
                    <td className="py-1 pr-2 whitespace-nowrap">{formatDateToBR(ocorrencia.data_ocorrencia)}</td>
                    <td className="py-1 pr-2">{ocorrencia.tipo?.descricao ?? "-"}</td>
                    <td className="py-1 pr-2">{ocorrencia.observacao || "-"}</td>
                    <td
                      className={cn(
                        "py-1 text-right font-mono font-semibold whitespace-nowrap",
                        ocorrencia.impacto_financeiro
                          ? isOcorrenciaSaida(ocorrencia)
                            ? "text-red-600"
                            : "text-green-700"
                          : "text-gray-400"
                      )}
                    >
                      {formatValorOcorrencia(ocorrencia)}
                    </td>
                  </tr>
                ))}
              </tbody>
              {mes.possuiFinanceiras && (
                <tfoot>
                  <tr className="border-t-2 border-gray-400 text-[10px] font-bold">
                    <td colSpan={4} className="pt-1.5 text-right">
                      <span className="text-green-700">Entradas {formatCurrency(mes.totais.entradas)}</span>
                      <span className="mx-2 text-gray-400">|</span>
                      <span className="text-red-600">Saídas {formatCurrency(mes.totais.saidas)}</span>
                      <span className="mx-2 text-gray-400">|</span>
                      <span className={mes.totais.saldo < 0 ? "text-red-600" : "text-green-700"}>
                        Saldo {formatCurrency(mes.totais.saldo)}
                      </span>
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </section>
        ))}
      </div>
    </>
  );
}
