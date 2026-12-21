import { AusenciaManual, ResumoTentativasTurno, TentativaInicioBloqueada, TurnosBloqueados } from "@/types/ponto-bloqueio";

export function isAusenciaManualDoTurno(
  ausencias: AusenciaManual[],
  usuarioId: string | undefined,
  colaboradorClienteId: number | null | undefined
): boolean {
  if (!usuarioId) return false;
  return ausencias.some(
    (ausencia) =>
      ausencia.usuario_id === usuarioId &&
      (ausencia.colaborador_cliente_id === null || ausencia.colaborador_cliente_id === (colaboradorClienteId ?? null))
  );
}

export function chaveTurnoTentativa(usuarioId: string, colaboradorClienteId: number | null | undefined): string {
  return `${usuarioId}:${colaboradorClienteId ?? "geral"}`;
}

export function resumirTentativasPorTurno(tentativas: TentativaInicioBloqueada[]): Record<string, ResumoTentativasTurno> {
  return tentativas.reduce<Record<string, ResumoTentativasTurno>>((resumo, tentativa) => {
    const chave = chaveTurnoTentativa(tentativa.usuario_id, tentativa.colaborador_cliente_id);
    const atual = resumo[chave];
    resumo[chave] = {
      quantidade: (atual?.quantidade ?? 0) + 1,
      ultimaTentativaEm: !atual || tentativa.tentado_em > atual.ultimaTentativaEm ? tentativa.tentado_em : atual.ultimaTentativaEm,
    };
    return resumo;
  }, {});
}

export function buscarResumoTentativasDoTurno(
  resumo: Record<string, ResumoTentativasTurno>,
  usuarioId: string | undefined,
  colaboradorClienteId: number | null | undefined
): ResumoTentativasTurno | null {
  if (!usuarioId) return null;
  return resumo[chaveTurnoTentativa(usuarioId, colaboradorClienteId)] ?? null;
}

export function filtrarTentativasNaoNotificadas(tentativas: TentativaInicioBloqueada[], idsNotificados: Set<string>): TentativaInicioBloqueada[] {
  return tentativas.filter((tentativa) => !idsNotificados.has(tentativa.id));
}

export function isTurnoBloqueado(turnosBloqueados: TurnosBloqueados | undefined, colaboradorClienteId: string | number | null | undefined): boolean {
  if (!turnosBloqueados || !colaboradorClienteId) return false;
  return turnosBloqueados.todos_os_turnos || turnosBloqueados.colaborador_cliente_ids.includes(Number(colaboradorClienteId));
}
