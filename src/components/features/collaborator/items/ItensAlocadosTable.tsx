import { ActionsDropdown } from "@/components/common/ActionsDropdown";
import { ResponsiveDataList } from "@/components/common/ResponsiveDataList";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { ActionItem } from "@/types/actions";
import { ColaboradorItem } from "@/types/database";
import { formatDateToBR } from "@/utils/formatters/date";
import { RotateCcw } from "lucide-react";
import { CategoriaBadge, DataInfo, ItemNomeCell, ObservacaoTexto, TABLE_HEAD_CLASSNAME } from "./ItemAlocacaoCells";

interface ItensAlocadosTableProps {
  alocacoes: ColaboradorItem[];
  onDevolver: (alocacao: ColaboradorItem) => void;
}

const montarAcoes = (alocacao: ColaboradorItem, onDevolver: (alocacao: ColaboradorItem) => void): ActionItem[] => [
  {
    label: "Devolver Item",
    icon: <RotateCcw className="w-4 h-4" />,
    onClick: () => onDevolver(alocacao),
  },
];

export function ItensAlocadosTable({ alocacoes, onDevolver }: ItensAlocadosTableProps) {
  return (
    <ResponsiveDataList
      data={alocacoes}
      mobileContainerClassName="space-y-3"
      mobileItemRenderer={(alocacao) => (
        <Card key={alocacao.id} className="bg-card border border-border rounded-[18px] overflow-hidden shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <ItemNomeCell alocacao={alocacao} />
              <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                <ActionsDropdown actions={montarAcoes(alocacao, onDevolver)} />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CategoriaBadge alocacao={alocacao} />
              <StatusBadge status={alocacao.situacao} />
            </div>
            <DataInfo label="Alocado em" data={formatDateToBR(alocacao.data_alocacao)} />
            {alocacao.observacao && <ObservacaoTexto texto={alocacao.observacao} />}
          </CardContent>
        </Card>
      )}
    >
      <div className="rounded-[18px] border border-border overflow-x-auto bg-card shadow-xs">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr className="border-b border-border text-left">
              <th className={`${TABLE_HEAD_CLASSNAME} pl-5`}>Item</th>
              <th className={`${TABLE_HEAD_CLASSNAME} whitespace-nowrap`}>Categoria</th>
              <th className={`${TABLE_HEAD_CLASSNAME} whitespace-nowrap`}>Alocado em</th>
              <th className={`${TABLE_HEAD_CLASSNAME} whitespace-nowrap`}>Situação</th>
              <th className={TABLE_HEAD_CLASSNAME}>Observação</th>
              <th className={`${TABLE_HEAD_CLASSNAME} text-right w-[72px]`}>Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {alocacoes.map((alocacao) => (
              <tr key={alocacao.id} className="hover:bg-muted/40 transition-colors group">
                <td className="py-4 pl-5 pr-4 align-middle">
                  <ItemNomeCell alocacao={alocacao} />
                </td>
                <td className="px-4 py-4 align-middle">
                  <CategoriaBadge alocacao={alocacao} />
                </td>
                <td className="px-4 py-4 align-middle text-sm text-foreground font-medium">
                  {formatDateToBR(alocacao.data_alocacao)}
                </td>
                <td className="px-4 py-4 align-middle">
                  <StatusBadge status={alocacao.situacao} />
                </td>
                <td className="px-4 py-4 align-middle">
                  <ObservacaoTexto texto={alocacao.observacao} />
                </td>
                <td className="px-4 py-4 text-right align-middle" onClick={(e) => e.stopPropagation()}>
                  <ActionsDropdown actions={montarAcoes(alocacao, onDevolver)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ResponsiveDataList>
  );
}
