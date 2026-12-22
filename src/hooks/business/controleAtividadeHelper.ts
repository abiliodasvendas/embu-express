import { ManagementStatus, SituacaoAtividade } from "@/types/enums";
import { RegistroPonto } from "@/types/database";

export type SecaoAtividade = { situacao: SituacaoAtividade; registros: RegistroPonto[] };

export const ORDEM_SITUACOES: SituacaoAtividade[] = [
  ManagementStatus.LATE,
  ManagementStatus.STARTING_SOON,
  ManagementStatus.OVERTIME,
  ManagementStatus.WORKING,
  ManagementStatus.ABSENT,
  ManagementStatus.WAITING,
  ManagementStatus.DONE,
];

const SITUACOES_QUE_PERMITEM_SEM_ATIVIDADE: ManagementStatus[] = [
  ManagementStatus.LATE,
  ManagementStatus.STARTING_SOON,
  ManagementStatus.WAITING,
];

const horarioInicio = (registro: RegistroPonto): string => registro.detalhes_calculo?.entrada?.turno_base ?? "";

const ordenarPorHorario = (registros: RegistroPonto[]): RegistroPonto[] =>
  [...registros].sort((a, b) => horarioInicio(a).localeCompare(horarioInicio(b)));

export function podeMarcarSemAtividade(registro: RegistroPonto): boolean {
  return !registro.entrada_hora && (!!registro.ausencia_manual || SITUACOES_QUE_PERMITEM_SEM_ATIVIDADE.includes(registro.situacao));
}

export function contarPorSituacao(registros: RegistroPonto[]): Record<ManagementStatus, number> {
  const contagem = Object.fromEntries(
    Object.values(ManagementStatus).map((situacao) => [situacao, 0])
  ) as Record<ManagementStatus, number>;

  contagem[ManagementStatus.ALL] = registros.length;
  registros.forEach((registro) => {
    contagem[registro.situacao] += 1;
  });
  return contagem;
}

export function agruparPorSituacao(registros: RegistroPonto[]): SecaoAtividade[] {
  return ORDEM_SITUACOES.map((situacao) => {
    const daSituacao = registros.filter((registro) => registro.situacao === situacao);
    return {
      situacao,
      registros: situacao === ManagementStatus.STARTING_SOON ? ordenarPorHorario(daSituacao) : daSituacao,
    };
  }).filter(({ registros: daSecao }) => daSecao.length > 0);
}

export function getTurnoDoRegistro(registro: RegistroPonto): number | null {
  return registro.colaborador_cliente_id ?? registro.colaborador_cliente?.id ?? null;
}

export function getChaveDoRegistro(registro: RegistroPonto): string {
  return registro.entrada_hora ? `registro:${registro.id}` : `turno:${getTurnoDoRegistro(registro) ?? registro.id}`;
}
