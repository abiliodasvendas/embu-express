export const STATUS_PONTO = {
  VERDE: "VERDE",
  AMARELO: "AMARELO",
  VERMELHO: "VERMELHO",
  ANTECIPADA: "ANTECIPADA",
  CINZA: "CINZA",
  EM_ANDAMENTO: "EM_ANDAMENTO",
  AUSENTE: "AUSENTE",
  PENDENTE: "PENDENTE",
} as const;

export const FILTER_OPTIONS = {
  TRABALHANDO: "trabalhando",
  INICIOU: "iniciou",
  CONCLUIU: "concluiu",
  FALTA_SAIDA: "falta_saida",
  EM_ATRASO: "em_atraso",
  AGUARDANDO: "aguardando",
  NAO_INICIOU: "nao_iniciou",
  TODOS: "todos"
} as const;

export const PONTO_SIDE = {
  ENTRADA: 'entrada',
  SAIDA: 'saida',
} as const;

export const TIPO_OCORRENCIA_SEM_ATIVIDADE = "SEM ATIVIDADE";

export const CONTROLE_ATIVIDADE_REFETCH_MS = 30000;
