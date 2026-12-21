import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  differenceInCalendarMonths,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isAfter,
  isSameDay,
  isValid,
  parseISO,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subDays,
  subMonths,
  subWeeks,
} from "date-fns";
import { PeriodoPreset } from "@/types/enums";
import { formatDateToBR, toLocalDateString } from "@/utils/formatters/date";

export interface Periodo {
  inicio: string;
  fim: string;
}

export type PeriodoDirecao = 1 | -1;

const DATE_FORMAT = "yyyy-MM-dd";
const WEEK_OPTIONS = { weekStartsOn: 1 } as const;

export const PERIODO_PRESET_LABELS: Record<PeriodoPreset, string> = {
  [PeriodoPreset.HOJE]: "Hoje",
  [PeriodoPreset.ONTEM]: "Ontem",
  [PeriodoPreset.ESTA_SEMANA]: "Esta semana",
  [PeriodoPreset.SEMANA_PASSADA]: "Semana passada",
  [PeriodoPreset.ESTE_MES]: "Este mês",
  [PeriodoPreset.MES_PASSADO]: "Mês passado",
  [PeriodoPreset.ULTIMOS_30_DIAS]: "Últimos 30 dias",
  [PeriodoPreset.ESTE_ANO]: "Este ano",
};

export const toPeriodoDate = (value: string): Date => parseISO(value);

export const toPeriodoString = (date: Date): string => format(date, DATE_FORMAT);

const buildPeriodo = (inicio: Date, fim: Date): Periodo => ({
  inicio: toPeriodoString(inicio),
  fim: toPeriodoString(fim),
});

const hoje = (): Date => parseISO(toLocalDateString());

export function getPeriodoFromPreset(preset: PeriodoPreset, referencia: Date = hoje()): Periodo {
  switch (preset) {
    case PeriodoPreset.HOJE:
      return buildPeriodo(referencia, referencia);
    case PeriodoPreset.ONTEM:
      return buildPeriodo(subDays(referencia, 1), subDays(referencia, 1));
    case PeriodoPreset.ESTA_SEMANA:
      return buildPeriodo(startOfWeek(referencia, WEEK_OPTIONS), endOfWeek(referencia, WEEK_OPTIONS));
    case PeriodoPreset.SEMANA_PASSADA: {
      const semanaPassada = subWeeks(referencia, 1);
      return buildPeriodo(startOfWeek(semanaPassada, WEEK_OPTIONS), endOfWeek(semanaPassada, WEEK_OPTIONS));
    }
    case PeriodoPreset.MES_PASSADO: {
      const mesPassado = subMonths(referencia, 1);
      return buildPeriodo(startOfMonth(mesPassado), endOfMonth(mesPassado));
    }
    case PeriodoPreset.ULTIMOS_30_DIAS:
      return buildPeriodo(subDays(referencia, 29), referencia);
    case PeriodoPreset.ESTE_ANO:
      return buildPeriodo(startOfYear(referencia), endOfYear(referencia));
    case PeriodoPreset.ESTE_MES:
    default:
      return buildPeriodo(startOfMonth(referencia), endOfMonth(referencia));
  }
}

export const getPeriodoMesAtual = (): Periodo => getPeriodoFromPreset(PeriodoPreset.ESTE_MES);

export const getPeriodoDoMes = (mes: number, ano: number): Periodo => {
  const referencia = new Date(ano, mes - 1, 1);
  return buildPeriodo(startOfMonth(referencia), endOfMonth(referencia));
};

export function detectPeriodoPreset(periodo: Periodo): PeriodoPreset | undefined {
  return Object.values(PeriodoPreset).find((preset) => {
    const candidato = getPeriodoFromPreset(preset);
    return candidato.inicio === periodo.inicio && candidato.fim === periodo.fim;
  });
}

const isMesesCompletos = (inicio: Date, fim: Date): boolean =>
  isSameDay(inicio, startOfMonth(inicio)) && isSameDay(fim, endOfMonth(fim));

export function shiftPeriodo(periodo: Periodo, direcao: PeriodoDirecao): Periodo {
  const inicio = toPeriodoDate(periodo.inicio);
  const fim = toPeriodoDate(periodo.fim);

  if (isMesesCompletos(inicio, fim)) {
    const quantidadeMeses = differenceInCalendarMonths(fim, inicio) + 1;
    const novoInicio = addMonths(inicio, quantidadeMeses * direcao);
    return buildPeriodo(novoInicio, endOfMonth(addMonths(novoInicio, quantidadeMeses - 1)));
  }

  const quantidadeDias = (differenceInCalendarDays(fim, inicio) + 1) * direcao;
  return buildPeriodo(addDays(inicio, quantidadeDias), addDays(fim, quantidadeDias));
}

export function isPeriodoValido(periodo: Partial<Periodo>): periodo is Periodo {
  if (!periodo.inicio || !periodo.fim) return false;
  const inicio = toPeriodoDate(periodo.inicio);
  const fim = toPeriodoDate(periodo.fim);
  return isValid(inicio) && isValid(fim) && !isAfter(inicio, fim);
}

export function formatPeriodoLabel(periodo: Periodo): string {
  if (periodo.inicio === periodo.fim) return formatDateToBR(periodo.inicio);
  return `${formatDateToBR(periodo.inicio)} – ${formatDateToBR(periodo.fim)}`;
}
