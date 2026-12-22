export enum SituacaoAlocacaoItem {
  ALOCADO = 'ALOCADO',
  NAO_DEVOLVIDO = 'NAO_DEVOLVIDO',
  DEVOLVIDO = 'DEVOLVIDO'
}

export enum StatusUsuario {
  ATIVO = 'ATIVO',
  INATIVO = 'INATIVO',
  PENDENTE = 'PENDENTE'
}

export enum StatusPonto {
  TRABALHANDO = 'trabalhando',
  PAUSADO = 'pausado',
  FINALIZADO = 'finalizado',
  AGUARDANDO = 'aguardando'
}

export enum StatusOcorrencia {
  PENDENTE = 'pendente',
  APROVADA = 'aprovada',
  REPROVADA = 'reprovada'
}

export enum OccurrenceFormMode {
  GENERAL = 'general',
  FINANCIAL = 'financial'
}

export enum StatusVisualPonto {
  VERDE = "VERDE",
  AMARELO = "AMARELO",
  VERMELHO = "VERMELHO",
  ANTECIPADA = "ANTECIPADA",
  CINZA = "CINZA",
  EM_ANDAMENTO = "EM_ANDAMENTO",
  AUSENTE = "AUSENTE",
  PENDENTE = "PENDENTE",
}

export enum FilterOptions {
  TRABALHANDO = "trabalhando",
  INICIOU = "iniciou",
  CONCLUIU = "concluiu",
  FALTA_SAIDA = "falta_saida",
  EM_ATRASO = "em_atraso",
  AGUARDANDO = "aguardando",
  NAO_INICIOU = "nao_iniciou",
  TODOS = "todos"
}

export enum OcorrenciaImpactoFilter {
  FINANCEIRAS = "financeiras",
  NAO_FINANCEIRAS = "nao_financeiras"
}

export enum PeriodoPreset {
  HOJE = "hoje",
  ONTEM = "ontem",
  ESTA_SEMANA = "esta_semana",
  SEMANA_PASSADA = "semana_passada",
  ESTE_MES = "este_mes",
  MES_PASSADO = "mes_passado",
  ULTIMOS_30_DIAS = "ultimos_30_dias",
  ESTE_ANO = "este_ano"
}

export enum PontoSide {
  ENTRADA = 'entrada',
  SAIDA = 'saida'
}

export enum ManagementStatus {
  ALL = 'ALL',
  LATE = 'LATE',
  STARTING_SOON = 'STARTING_SOON',
  WORKING = 'WORKING',
  OVERTIME = 'OVERTIME',
  DONE = 'DONE',
  WAITING = 'WAITING',
  ABSENT = 'ABSENT'
}

export type SituacaoAtividade = Exclude<ManagementStatus, ManagementStatus.ALL>;

export enum TicketType {
  BUG = 'BUG',
  FEATURE = 'FEATURE',
  IMPROVEMENT = 'IMPROVEMENT'
}

export const TICKET_TYPE_LABELS: Record<TicketType, string> = {
  [TicketType.BUG]: "Erro (Bug)",
  [TicketType.FEATURE]: "Nova Funcionalidade",
  [TicketType.IMPROVEMENT]: "Ajustes/Alterações"
};

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  CANCELED = 'CANCELED'
}

export const TICKET_STATUS_LABELS: Record<TicketStatus, string> = {
  [TicketStatus.CANCELED]: "Cancelado",
  [TicketStatus.OPEN]: "Aberto",
  [TicketStatus.IN_PROGRESS]: "Em Andamento",
  [TicketStatus.DONE]: "Concluído"
};

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export const TICKET_PRIORITY_LABELS: Record<TicketPriority, string> = {
  [TicketPriority.LOW]: "Baixa",
  [TicketPriority.MEDIUM]: "Média",
  [TicketPriority.HIGH]: "Alta"
};

export enum LeadMotoboyStatus {
  NOVO = "NOVO",
  EM_CONTATO = "EM_CONTATO",
  ENTREVISTA_DOCUMENTOS = "ENTREVISTA_DOCUMENTOS",
  CONTRATADO = "CONTRATADO",
  BANCO_TALENTOS = "BANCO_TALENTOS",
  DESCARTADO = "DESCARTADO",
}

export const LEAD_MOTOBOY_STATUS_LABELS: Record<LeadMotoboyStatus, string> = {
  [LeadMotoboyStatus.NOVO]: "Novo",
  [LeadMotoboyStatus.EM_CONTATO]: "Em contato",
  [LeadMotoboyStatus.ENTREVISTA_DOCUMENTOS]: "Entrevista / documentos",
  [LeadMotoboyStatus.CONTRATADO]: "Contratado",
  [LeadMotoboyStatus.BANCO_TALENTOS]: "Banco de talentos",
  [LeadMotoboyStatus.DESCARTADO]: "Descartado",
};

export enum LeadClienteStatus {
  NOVO = "NOVO",
  EM_CONTATO = "EM_CONTATO",
  PROPOSTA_ENVIADA = "PROPOSTA_ENVIADA",
  NEGOCIACAO = "NEGOCIACAO",
  FECHADO = "FECHADO",
  PERDIDO = "PERDIDO",
  ARQUIVADO = "ARQUIVADO",
}

export const LEAD_CLIENTE_STATUS_LABELS: Record<LeadClienteStatus, string> = {
  [LeadClienteStatus.NOVO]: "Novo",
  [LeadClienteStatus.EM_CONTATO]: "Em contato",
  [LeadClienteStatus.PROPOSTA_ENVIADA]: "Proposta enviada",
  [LeadClienteStatus.NEGOCIACAO]: "Negociação",
  [LeadClienteStatus.FECHADO]: "Fechado",
  [LeadClienteStatus.PERDIDO]: "Perdido",
  [LeadClienteStatus.ARQUIVADO]: "Arquivado",
};

export enum MotivoDescarteMotoboy {
  SEM_CNH = "SEM_CNH",
  MOTO_IRREGULAR = "MOTO_IRREGULAR",
  FORA_DA_REGIAO = "FORA_DA_REGIAO",
  NAO_RESPONDEU = "NAO_RESPONDEU",
  DESISTIU = "DESISTIU",
  OUTRO = "OUTRO",
}

export const MOTIVO_DESCARTE_MOTOBOY_LABELS: Record<MotivoDescarteMotoboy, string> = {
  [MotivoDescarteMotoboy.SEM_CNH]: "Sem CNH",
  [MotivoDescarteMotoboy.MOTO_IRREGULAR]: "Moto irregular",
  [MotivoDescarteMotoboy.FORA_DA_REGIAO]: "Fora da região",
  [MotivoDescarteMotoboy.NAO_RESPONDEU]: "Não respondeu",
  [MotivoDescarteMotoboy.DESISTIU]: "Desistiu",
  [MotivoDescarteMotoboy.OUTRO]: "Outro",
};

export enum MotivoPerdaCliente {
  FORA_DE_PERFIL = "FORA_DE_PERFIL",
  PRECO = "PRECO",
  NAO_RESPONDEU = "NAO_RESPONDEU",
  JA_TEM_FORNECEDOR = "JA_TEM_FORNECEDOR",
  OUTRO = "OUTRO",
}

export const MOTIVO_PERDA_CLIENTE_LABELS: Record<MotivoPerdaCliente, string> = {
  [MotivoPerdaCliente.FORA_DE_PERFIL]: "Fora de perfil",
  [MotivoPerdaCliente.PRECO]: "Preço",
  [MotivoPerdaCliente.NAO_RESPONDEU]: "Não respondeu",
  [MotivoPerdaCliente.JA_TEM_FORNECEDOR]: "Já tem fornecedor",
  [MotivoPerdaCliente.OUTRO]: "Outro",
};

export enum MotoPropriedade {
  PROPRIA = "PROPRIA",
  ALUGADA = "ALUGADA",
}

export const MOTO_PROPRIEDADE_LABELS: Record<MotoPropriedade, string> = {
  [MotoPropriedade.PROPRIA]: "Própria",
  [MotoPropriedade.ALUGADA]: "Alugada",
};

// Valores enviados pelo formulário de orçamento do site (embuexpress.com.br).
export enum SegmentoCliente {
  DROGARIA = "drogaria",
  AUTOPECAS = "autopecas",
  TINTA = "tinta",
  OUTRO = "outro",
}

export const SEGMENTO_CLIENTE_LABELS: Record<SegmentoCliente, string> = {
  [SegmentoCliente.DROGARIA]: "Drogaria",
  [SegmentoCliente.AUTOPECAS]: "Auto peças",
  [SegmentoCliente.TINTA]: "Loja de tinta",
  [SegmentoCliente.OUTRO]: "Outro",
};

export enum EntregasDiaFaixa {
  ATE_10 = "1-10",
  DE_10_A_30 = "10-30",
  DE_30_A_50 = "30-50",
  DE_50_A_100 = "50-100",
  MAIS_100 = "100+",
}

export const ENTREGAS_DIA_LABELS: Record<EntregasDiaFaixa, string> = {
  [EntregasDiaFaixa.ATE_10]: "Até 10",
  [EntregasDiaFaixa.DE_10_A_30]: "10 a 30",
  [EntregasDiaFaixa.DE_30_A_50]: "30 a 50",
  [EntregasDiaFaixa.DE_50_A_100]: "50 a 100",
  [EntregasDiaFaixa.MAIS_100]: "Mais de 100",
};

export enum DiaSemana {
  SEG = "SEG",
  TER = "TER",
  QUA = "QUA",
  QUI = "QUI",
  SEX = "SEX",
  SAB = "SAB",
  DOM = "DOM",
}

export const DIA_SEMANA_LABELS: Record<DiaSemana, string> = {
  [DiaSemana.SEG]: "Seg",
  [DiaSemana.TER]: "Ter",
  [DiaSemana.QUA]: "Qua",
  [DiaSemana.QUI]: "Qui",
  [DiaSemana.SEX]: "Sex",
  [DiaSemana.SAB]: "Sáb",
  [DiaSemana.DOM]: "Dom",
};

export enum RaioEntrega {
  ATE_3 = "ATE_3",
  DE_3_A_5 = "DE_3_A_5",
  DE_5_A_10 = "DE_5_A_10",
  MAIS_10 = "MAIS_10",
}

export const RAIO_ENTREGA_LABELS: Record<RaioEntrega, string> = {
  [RaioEntrega.ATE_3]: "Até 3 km",
  [RaioEntrega.DE_3_A_5]: "3 a 5 km",
  [RaioEntrega.DE_5_A_10]: "5 a 10 km",
  [RaioEntrega.MAIS_10]: "Mais de 10 km",
};

export enum LeadOrigem {
  SITE = "SITE",
  IMPORTACAO = "IMPORTACAO",
  MANUAL = "MANUAL",
}

export const LEAD_ORIGEM_LABELS: Record<LeadOrigem, string> = {
  [LeadOrigem.SITE]: "Site",
  [LeadOrigem.IMPORTACAO]: "Importação",
  [LeadOrigem.MANUAL]: "Manual",
};

export enum LeadHistoricoTipo {
  CRIACAO = "CRIACAO",
  MUDANCA_STATUS = "MUDANCA_STATUS",
  NOTA = "NOTA",
  EDICAO = "EDICAO",
  NOVO_CADASTRO_SITE = "NOVO_CADASTRO_SITE",
}

export const LEAD_HISTORICO_TIPO_LABELS: Record<LeadHistoricoTipo, string> = {
  [LeadHistoricoTipo.CRIACAO]: "Lead criado",
  [LeadHistoricoTipo.MUDANCA_STATUS]: "Mudança de status",
  [LeadHistoricoTipo.NOTA]: "Nota",
  [LeadHistoricoTipo.EDICAO]: "Dados editados",
  [LeadHistoricoTipo.NOVO_CADASTRO_SITE]: "Cadastrou de novo pelo site",
};

export enum LeadTipo {
  MOTOBOY = "MOTOBOY",
  CLIENTE = "CLIENTE",
}
