export interface AusenciaManual {
  usuario_id: string;
  colaborador_cliente_id: number | null;
  data_referencia: string;
}

export interface AusenciaManualTurnoPayload {
  usuarioId: string;
  colaboradorClienteId: number | null;
}

export interface TurnosBloqueados {
  todos_os_turnos: boolean;
  colaborador_cliente_ids: number[];
}

export interface TentativaInicioBloqueada {
  id: string;
  usuario_id: string;
  usuario_nome: string | null;
  colaborador_cliente_id: number | null;
  cliente_nome: string | null;
  data_referencia: string;
  tentado_em: string;
}

export interface ResumoTentativasTurno {
  quantidade: number;
  ultimaTentativaEm: string;
}
