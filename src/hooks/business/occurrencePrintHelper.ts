import { LANCAMENTO_TIPO } from "@/constants/financeiro.constants";
import { Ocorrencia } from "@/types/database";
import { meses } from "@/utils/formatters/constants";

export interface OcorrenciaMesTotais {
  entradas: number;
  saidas: number;
  saldo: number;
}

export interface OcorrenciasDoMes {
  chave: string;
  titulo: string;
  ocorrencias: Ocorrencia[];
  totais: OcorrenciaMesTotais;
  possuiFinanceiras: boolean;
}

export const isOcorrenciaSaida = (ocorrencia: Ocorrencia): boolean =>
  ocorrencia.tipo_lancamento === LANCAMENTO_TIPO.SAIDA;

const calcularTotais = (ocorrencias: Ocorrencia[]): OcorrenciaMesTotais => {
  const financeiras = ocorrencias.filter((ocorrencia) => ocorrencia.impacto_financeiro);
  const entradas = financeiras
    .filter((ocorrencia) => !isOcorrenciaSaida(ocorrencia))
    .reduce((total, ocorrencia) => total + (ocorrencia.valor ?? 0), 0);
  const saidas = financeiras
    .filter(isOcorrenciaSaida)
    .reduce((total, ocorrencia) => total + (ocorrencia.valor ?? 0), 0);
  return { entradas, saidas, saldo: entradas - saidas };
};

export function agruparOcorrenciasPorMes(ocorrencias: Ocorrencia[]): OcorrenciasDoMes[] {
  const ordenadas = [...ocorrencias].sort((a, b) =>
    a.data_ocorrencia === b.data_ocorrencia
      ? (b.created_at ?? "").localeCompare(a.created_at ?? "")
      : b.data_ocorrencia.localeCompare(a.data_ocorrencia)
  );

  const grupos = new Map<string, Ocorrencia[]>();
  ordenadas.forEach((ocorrencia) => {
    const chave = ocorrencia.data_ocorrencia.slice(0, 7);
    grupos.set(chave, [...(grupos.get(chave) ?? []), ocorrencia]);
  });

  return Array.from(grupos.entries()).map(([chave, itens]) => {
    const [ano, mes] = chave.split("-").map(Number);
    return {
      chave,
      titulo: `${meses[mes - 1]}/${ano}`,
      ocorrencias: itens,
      totais: calcularTotais(itens),
      possuiFinanceiras: itens.some((ocorrencia) => ocorrencia.impacto_financeiro),
    };
  });
}
