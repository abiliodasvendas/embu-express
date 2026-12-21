import { ActionsDropdown } from "@/components/common/ActionsDropdown";
import { ResponsiveDataList } from "@/components/common/ResponsiveDataList";
import { Card, CardContent } from "@/components/ui/card";
import { ActionItem } from "@/types/actions";
import { ColaboradorItem } from "@/types/database";
import { formatDateToBR } from "@/utils/formatters/date";
import { Undo2 } from "lucide-react";
import { CategoriaBadge, DataInfo, ItemNomeCell, ObservacaoTexto, TABLE_HEAD_CLASSNAME } from "./ItemAlocacaoCells";

interface ItensDevolvidosTableProps {
  alocacoes: ColaboradorItem[];
  onDesfazer: (alocacao: ColaboradorItem) => void;
  isDesfazendo: boolean;
}

const formatarData = (data: string | null) => (data ? formatDateToBR(data) : "-");

export function ItensDevolvidosTable({ alocacoes, onDesfazer, isDesfazendo }: ItensDevolvidosTableProps) {
  const montarAcoes = (alocacao: ColaboradorItem): ActionItem[] => [
    {
      label: "Desfazer Devolução",
      icon: <Undo2 className="w-4 h-4" />,
      onClick: () => onDesfazer(alocacao),
      disabled: isDesfazendo,
    },
  ];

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
                <ActionsDropdown actions={montarAcoes(alocacao)} />
              </div>
            </div>
            <CategoriaBadge alocacao={alocacao} />
            <div className="space-y-1">
              <DataInfo label="Alocado em" data={formatDateToBR(alocacao.data_alocacao)} />
              <DataInfo label="Devolvido em" data={formatarData(alocacao.data_devolucao)} />
              {alocacao.devolvido_por_usuario && (
                <DataInfo label="Registrado por" data={alocacao.devolvido_por_usuario.nome_completo} />
              )}
            </div>
            {alocacao.observacao_devolucao && <ObservacaoTexto texto={alocacao.observacao_devolucao} />}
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
              <th className={`${TABLE_HEAD_CLASSNAME} whitespace-nowrap`}>Devolvido em</th>
              <th className={`${TABLE_HEAD_CLASSNAME} whitespace-nowrap`}>Registrado por</th>
              <th className={TABLE_HEAD_CLASSNAME}>Obs. da devolução</th>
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
                <td className="px-4 py-4 align-middle text-sm text-muted-foreground font-medium">
                  {formatDateToBR(alocacao.data_alocacao)}
                </td>
                <td className="px-4 py-4 align-middle text-sm text-foreground font-medium">
                  {formatarData(alocacao.data_devolucao)}
                </td>
                <td className="px-4 py-4 align-middle text-sm text-muted-foreground font-medium truncate max-w-[160px]">
                  {alocacao.devolvido_por_usuario?.nome_completo ?? "-"}
                </td>
                <td className="px-4 py-4 align-middle">
                  <ObservacaoTexto texto={alocacao.observacao_devolucao} />
                </td>
                <td className="px-4 py-4 text-right align-middle" onClick={(e) => e.stopPropagation()}>
                  <ActionsDropdown actions={montarAcoes(alocacao)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ResponsiveDataList>
  );
}
