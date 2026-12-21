import { ColaboradorItem } from "@/types/database";
import { SituacaoAlocacaoItem } from "@/types/enums";

export interface AlocacoesSeparadas {
  emAberto: ColaboradorItem[];
  devolvidas: ColaboradorItem[];
}

export const isAlocacaoDevolvida = (alocacao: ColaboradorItem): boolean =>
  alocacao.situacao === SituacaoAlocacaoItem.DEVOLVIDO;

export const separarAlocacoesPorSituacao = (alocacoes: ColaboradorItem[]): AlocacoesSeparadas => ({
  emAberto: alocacoes.filter((alocacao) => !isAlocacaoDevolvida(alocacao)),
  devolvidas: alocacoes
    .filter(isAlocacaoDevolvida)
    .sort((a, b) => (b.data_devolucao ?? "").localeCompare(a.data_devolucao ?? "")),
});

export const possuiItensEmAberto = (alocacoes: ColaboradorItem[]): boolean =>
  alocacoes.some((alocacao) => !isAlocacaoDevolvida(alocacao));

export const obterDataMinimaDevolucao = (alocacoes: ColaboradorItem[]): string =>
  alocacoes.reduce((maior, alocacao) => (alocacao.data_alocacao > maior ? alocacao.data_alocacao : maior), "");

export const formatarTotalAlocados = (total: number): string =>
  `${total} ${total === 1 ? "alocado" : "alocados"}`;

export const formatarTotalNaoDevolvidos = (total: number): string =>
  `${total} ${total === 1 ? "não devolvido" : "não devolvidos"}`;
