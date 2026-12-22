import { SituacaoAlocacaoItem, StatusUsuario, TicketType, TicketStatus, TicketPriority, SituacaoAtividade } from "./enums";
import type { TipoContaPagarType } from "@/constants/financeiro.constants";

export interface Perfil {
  id: number;
  nome: string;
  descricao?: string;
  total_colaboradores?: number;
  created_at?: string;
  perfil_permissoes?: PerfilPermissao[];
}

export interface ConfiguracoesSistema {
  chave: string;
  valor: string;
  descricao?: string;
  updated_at?: string;
}

export interface Client {
  id: number;
  public_id: string;
  nome_fantasia: string;
  ativo: boolean;
  latitude?: number | null;
  longitude?: number | null;
  valor_total_contrato?: number;
  unidades?: Unidade[];
  created_at?: string;
  updated_at?: string;
}

export interface Unidade {
  id: number;
  cliente_id: number;
  nome_unidade: string;
  razao_social: string;
  cnpj: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento?: string | null;
  bairro: string;
  cidade: string;
  estado: string;
  km_contratados?: number | null;
  escala_semanal?: number[] | null;
  latitude?: number | null;
  longitude?: number | null;
  ativo: boolean;
  valor_contrato_mensal?: number;
  periodicidade?: 'QUINZENAL' | 'MENSAL' | 'SEMANAL';
  dia_vencimento_padrao?: number;
  dia_vencimento_segunda_quinzena?: number | null;
  empresa_emissora_padrao_id?: number | null;
  empresa_emissora_padrao?: Empresa | null;
  conta_bancaria_padrao_id?: string | null;
  conta_bancaria_padrao?: ContaBancaria | null;
  tipo_cobranca?: string;
  cliente?: Partial<Client>;
  created_at?: string;
  updated_at?: string;
}

export interface Empresa {
  id: number;
  nome_fantasia: string;
  razao_social: string;
  cnpj: string;
  ativo: boolean;
  created_at?: string;
  codigo?: string | null;
}

export interface Usuario {
  id: string;
  perfil_id: number;
  nome_completo: string;
  cpf: string;
  email: string;
  senha_padrao: boolean;
  status: StatusUsuario;
  created_at?: string;
  updated_at?: string;
  data_nascimento?: string | null;
  rg?: string | null;
  nome_mae?: string | null;
  endereco_completo?: string | null;
  telefone?: string | null;
  telefone_recado?: string | null;
  cnh_registro?: string | null;
  cnh_vencimento?: string | null;
  cnh_categoria?: string | null;
  cnpj?: string | null;
  tipo_chave_pix?: string | null;
  chave_pix?: string | null;
  moto_modelo?: string | null;
  moto_cor?: string | null;
  moto_ano?: string | null;
  moto_placa?: string | null;
  valor_mei?: number | null;
  perfil?: Perfil;
  links?: ColaboradorCliente[];
  foto_url?: string;
}

export interface PontoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
  device?: string;
}

export interface PontoMetadata {
  accuracy?: number;
  address?: string;
  device?: string;
}

export interface DetalhesCalculo {
  entrada: {
    turno_base: string | null;
    diff_minutos: number;
    tolerancia: number;
  };
  saida: {
    turno_base: string | null;
    diff_minutos: number;
    tolerancia: number;
    limite_he_excessiva?: number;
  };
  resumo: {
    horas_trabalhadas: string;
    horas_pausa: string;
    pausa_total: number;
    pausa_configurada: number;
    pausa_extra: number;
    km_trabalhado: number;
    km_pausa: number;
    diff_km?: number;
    total_trabalhado?: string;
  };
}

export interface RegistroPonto {
  id: number;
  usuario_id: string;
  data_referencia: string;
  entrada_hora: string;
  saida_hora?: string | null;
  status_entrada: string;
  status_saida?: string;
  saldo_minutos?: number | null;
  cliente_id?: number | null;
  empresa_id?: number | null;
  colaborador_cliente_id?: number | null;
  detalhes_calculo?: DetalhesCalculo | null;
  entrada_loc?: PontoLocation | null;
  entrada_lat?: number | null;
  entrada_lng?: number | null;
  entrada_km?: number | null;
  entrada_metadata?: PontoMetadata | null;
  saida_loc?: PontoLocation | null;
  saida_lat?: number | null;
  saida_lng?: number | null;
  saida_km?: number | null;
  saida_metadata?: PontoMetadata | null;
  saida_distancia_trabalho?: number | null;
  total_pausas_minutos?: number | null;
  created_at?: string;
  updated_at?: string;
  usuario?: Usuario;
  pausas?: Pausa[];
  cliente?: { nome_fantasia: string };
  colaborador_cliente?: ColaboradorCliente;
  observacao?: string | null;
  ausente?: boolean;
  ausencia_manual?: boolean;
  situacao?: SituacaoAtividade;
}

export interface RelatorioPonto extends RegistroPonto {
  colaborador_nome?: string;
  colaborador_cpf?: string;
  cliente_nome?: string;
  total_pausas_minutos?: number;
  tempo_trabalhado_minutos?: number;
  qtd_pausas?: number;
  total_km_trabalho?: number;
  total_km_pausa?: number;
  turno_hora_inicio?: string;
  turno_hora_fim?: string;
}

// Alias for convenience
export type Ponto = RegistroPonto;

export interface Pausa {
  id: number;
  ponto_id: number;
  inicio_hora: string;
  fim_hora?: string | null;
  inicio_km?: number | null;
  fim_km?: number | null;
  inicio_loc?: PontoLocation | null;
  inicio_lat?: number | null;
  inicio_lng?: number | null;
  inicio_metadata?: PontoMetadata | null;
  fim_loc?: PontoLocation | null;
  fim_lat?: number | null;
  fim_lng?: number | null;
  fim_metadata?: PontoMetadata | null;
  distancia_trabalho?: number | null;
  distancia_pausa?: number | null;
  created_at?: string;
  updated_at?: string;
}

export interface HorarioTrabalhoTurno {
  id?: number;
  colaborador_cliente_id?: number;
  dia_semana: number;
  hora_inicio: string;
  hora_fim: string;
  tolerancia_pausa_min?: number | null;
  created_at?: string | null;
}

export interface ColaboradorCliente {
  id: number;
  colaborador_id: string;
  cliente_id: number;
  unidade_id: number;
  empresa_id: number;
  valor_contrato: number;
  valor_aluguel?: number | null;
  valor_bonus?: number | null;
  ajuda_custo?: number | null;
  valor_adiantamento?: number | null;
  taxa_entrega?: number | null;
  data_inicio?: string | null;
  data_fim?: string | null;
  hora_inicio?: string | null;
  hora_fim?: string | null;
  cliente?: Client;
  unidade?: Unidade;
  empresa?: Empresa;
  horarios?: HorarioTrabalhoTurno[] | null;
  validar_localizacao?: boolean;
  tipo_alocacao?: 'PADRAO' | 'RESERVA' | 'FISCAL';
  created_at?: string;
  updated_at?: string;
}

export interface Feriado {
  id: number;
  data: string;
  descricao: string;
  created_at?: string;
}

export interface Permissao {
  id: number;
  nome: string;
  nome_interno: string;
  descricao?: string;
  modulo?: string;
}

export interface PerfilPermissao {
  id: number;
  perfil_id: number;
  permissao_id: number;
  permissao?: Permissao;
}

export interface TipoOcorrencia {
  id: number;
  descricao: string;
  impacto_financeiro?: boolean;
  valor_padrao?: number | null;
  tipo_lancamento?: 'ENTRADA' | 'SAIDA';
  created_at?: string;
}

export interface Ocorrencia {
  id?: number;
  is_virtual?: boolean;
  colaborador_id: string;
  colaborador_cliente_id?: number | null;
  tipo_id: number;
  data_ocorrencia: string;
  valor?: number | null;
  impacto_financeiro?: boolean;
  tipo_lancamento?: 'ENTRADA' | 'SAIDA';
  observacao: string;
  is_parcelado?: boolean;
  quantidade_parcelas?: number;
  criado_por?: string;
  created_at?: string;
  updated_at?: string;
  tipo?: Partial<TipoOcorrencia>;
  colaborador?: Partial<Usuario>;
  criado_por_usuario?: Partial<Usuario>;
  vinculo?: Partial<ColaboradorCliente>;
}

export interface CategoriaItem {
  id: number;
  nome: string;
  created_at?: string;
  updated_at?: string;
}

export interface ItemEquipamento {
  id: number;
  nome: string;
  categoria_id: number;
  ativo: boolean;
  created_at?: string;
  updated_at?: string;
  categoria?: CategoriaItem;
  total_alocado?: number;
  total_nao_devolvido?: number;
}

export interface ColaboradorItem {
  id: number;
  colaborador_id: string;
  item_id: number;
  quantidade: number;
  data_alocacao: string;
  data_devolucao: string | null;
  devolvido_por: string | null;
  observacao?: string | null;
  observacao_devolucao: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  situacao: SituacaoAlocacaoItem;
  item?: ItemEquipamento;
  colaborador?: { nome_completo: string; cpf: string; status: StatusUsuario };
  criado_por_usuario?: { nome_completo: string } | null;
  devolvido_por_usuario?: { nome_completo: string } | null;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  type: TicketType;
  status: TicketStatus;
  priority: TicketPriority;
  author_id: string;
  attachments: string[];
  created_at?: string;
  updated_at?: string;
  author?: {
    id: string;
    nome_completo: string;
  };
}

export interface TicketComment {
  id: string;
  ticket_id: string;
  author_id: string;
  content: string;
  created_at?: string;
  author?: {
    id: string;
    nome_completo: string;
  };
}

export interface Convenio {
  id: string;
  nome: string;
  ativo: boolean;
  token: string;
  empresa_id?: number | null;
  conta_bancaria_id?: string | null;
  dia_vencimento_padrao?: number;
  periodicidade?: 'MENSAL' | 'QUINZENAL' | 'SEMANAL';
  created_at: string;
}

export interface LancamentoConvenio {
  id: string;
  convenio_id: string;
  colaborador_id: string | null;
  data_lancamento: string;
  valor: number;
  descricao?: string;
  moto_embu: boolean;
  centro_custo?: string | null;
  veiculo_id?: string | null;
  created_at: string;
  updated_at?: string;
  convenio?: Convenio;
  colaborador?: { id: string; nome_completo: string; cpf?: string };
}

export interface ContaBancaria {
  id: string;
  empresa_id: number;
  banco_nome: string;
  agencia?: string | null;
  conta?: string | null;
  tipo_conta?: string;
  ativo: boolean;
  created_at?: string;
  updated_at?: string;
  empresa?: Empresa;
}

export interface ContaBancariaComSaldo extends ContaBancaria {
  saldo_atual: number;
  saldo_projetado: number;
  total_entradas_realizadas: number;
  total_saidas_realizadas: number;
  total_entradas_previstas: number;
  total_saidas_previstas: number;
  total_transacoes: number;
  total_transferencias_entrada: number;
  total_transferencias_saida: number;
}

export interface IndicadoresCaixa {
  saldo_inicio_mes: number;
  saldo_atual: number;
  entrou_no_mes: number;
  saiu_no_mes: number;
  resultado_do_mes: number;
  falta_receber: number;
  falta_pagar: number;
  saldo_previsto_fim_mes: number;
}

export interface ResumoCaixaContas extends IndicadoresCaixa {
  total_contas: number;
}

export type StatusFatura = 'PENDENTE' | 'PAGO_PARCIAL' | 'LIQUIDADA' | 'CANCELADA';

export interface FaturaCliente {
  id: string;
  cliente_id: number;
  unidade_id: number;
  empresa_id: number;
  mes_competencia: number;
  ano_competencia: number;
  quinzena: number;
  valor_faturado: number;
  valor_pago: number;
  data_emissao: string;
  data_vencimento: string;
  status: StatusFatura;
  dias_esperados?: number;
  dias_trabalhados?: number;
  faltas_sem_cobertura?: number;
  numero_os?: string | null;
  is_previsao?: boolean;
  tipo_periodo?: 'QUINZENAL' | 'MENSAL' | 'SEMANAL' | null;
  numero_periodo?: number | null;
  data_inicio_apuracao?: string | null;
  data_fim_apuracao?: string | null;
  observacoes?: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  cliente?: Client;
  unidade?: Partial<Unidade>;
  empresa?: Empresa;
  recebimentos?: FaturaRecebimento[];
}

export interface LoteRecebimento {
  id: string;
  conta_bancaria_destino_id: string;
  data_deposito: string;
  valor_total_depositado: number;
  comprovante_url?: string | null;
  observacao?: string | null;
  criado_por?: string | null;
  created_at?: string;
  conta_bancaria?: ContaBancaria;
  itens?: FaturaRecebimento[];
}

export interface FaturaRecebimento {
  id: string;
  lote_recebimento_id?: string | null;
  fatura_id: string;
  conta_bancaria_id: string;
  data_recebimento: string;
  valor_alocado: number;
  observacao?: string | null;
  criado_por?: string | null;
  created_at?: string;
  fatura?: FaturaCliente;
  conta_bancaria?: ContaBancaria;
}

export interface TransferenciaIntercompany {
  id: string;
  fatura_recebimento_id?: string | null;
  empresa_credora_id: number;
  empresa_devedora_id: number;
  valor: number;
  data_fato_gerador: string;
  status: 'PENDENTE_ACERTO' | 'COMPENSADO';
  data_acerto?: string | null;
  comprovante_acerto_url?: string | null;
  observacao?: string | null;
  created_at?: string;
  updated_at?: string;
  empresa_credora?: Empresa;
  empresa_devedora?: Empresa;
  fatura_recebimento?: FaturaRecebimento;
}

export type EscopoCategoriaFinanceira = 'ENTRADA_AVULSA' | 'SAIDA_AVULSA' | 'DESPESA';

export type GrupoDreCategoriaFinanceira =
  | 'RECEITA_OPERACIONAL'
  | 'DESPESA_FIXA'
  | 'DESPESA_VARIAVEL'
  | 'TRIBUTO_DAS'
  | 'PROLABORE'
  | 'PARCELAMENTO_FISCAL'
  | 'INVESTIMENTO_FINANCIAMENTO'
  | 'DESPESA_FINANCEIRA'
  | 'NAO_AFETA_DRE';

export interface CategoriaFinanceira {
  id: string;
  codigo: string;
  nome: string;
  escopo: EscopoCategoriaFinanceira;
  grupo_dre: GrupoDreCategoriaFinanceira;
  afeta_dre: boolean;
  is_sistema: boolean;
  ativo: boolean;
  created_at: string;
  updated_at: string;
  vinculos_count?: number;
}

export type CategoriaDespesa =
  | 'DESPESA_FIXA'
  | 'TRIBUTO_DAS'
  | 'PARCELAMENTO_FISCAL'
  | 'INVESTIMENTO_FINANCIAMENTO'
  | 'EMPRESTIMO'
  | 'DESPESA_FINANCEIRA'
  | 'PROLABORE'
  | 'INVESTIMENTO_PATRIMONIAL'
  | 'CARTAO_CREDITO'
  | 'DESPESA_ADMINISTRATIVA'
  | 'DESPESA_FROTA_DOCUMENTO'
  | (string & {});

export type StatusDespesa = 'PENDENTE' | 'ADIADA' | 'PAGO' | 'CANCELADO';

export type TipoMovimentacaoAvulsa = 'ENTRADA' | 'SAIDA';

export type CategoriaMovimentacaoAvulsa =
  | 'FRETE_ESPORADICO'
  | 'RENDIMENTO_APLICACAO'
  | 'REEMBOLSO_CLIENTE'
  | 'DOACAO_APORTE'
  | 'OUTRAS_ENTRADAS'
  | 'DESPESA_OPERACIONAL_AVULSA'
  | 'REEMBOLSO_DESPESA'
  | 'TARIFA_BANCARIA'
  | 'OUTRAS_SAIDAS'
  | 'TRANSFERENCIA_ENTRE_CONTAS'
  | (string & {});

export interface MovimentacaoAvulsa {
  id: string;
  empresa_id: number;
  conta_bancaria_id?: string | null;
  conta_contrapartida_id?: string | null;
  transferencia_par_id?: string | null;
  tipo_movimentacao: TipoMovimentacaoAvulsa;
  categoria: CategoriaMovimentacaoAvulsa;
  descricao: string;
  valor: number;
  data_movimentacao: string;
  mes_competencia: number;
  ano_competencia: number;
  comprovante_url?: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  empresa?: Empresa;
  conta_bancaria?: ContaBancaria;
  conta_contrapartida?: ContaBancaria | null;
}

export interface DespesaOperacional {
  id: string;
  empresa_id?: number | null;
  conta_bancaria_id?: string | null;
  lote_pagamento_id?: string | null;
  categoria: CategoriaDespesa;
  descricao: string;
  mes_competencia: number;
  ano_competencia: number;
  valor_previsto: number;
  valor_pago?: number;
  data_vencimento: string;
  data_pagamento?: string | null;
  status: StatusDespesa;
  is_holding: boolean;
  grupo_parcelamento_id?: string | null;
  numero_parcela?: number | null;
  total_parcelas?: number | null;
  is_recorrente?: boolean;
  recorrencia_origem_id?: string | null;
  dia_vencimento_base?: number | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  empresa?: Partial<Empresa> | null;
  conta_bancaria?: ContaBancaria;
}

export interface FechamentoCaixaMensal {
  id: string;
  mes: number;
  ano: number;
  saldo_inicial_consolidado: number;
  fechado_por?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface AlocacaoTemporaria {
  id: string;
  reserva_id: string;
  titular_ausente_id?: string | null;
  cliente_id: number;
  unidade_id?: number | null;
  data_cobertura: string;
  alocado_por?: string | null;
  observacao?: string | null;
  created_at?: string;
  reserva?: Usuario;
  titular_ausente?: Usuario;
  cliente?: Client;
  unidade?: Unidade;
}

export type StatusFaturaFornecedorConvenio =
  | 'PENDENTE'
  | 'PAGO_PARCIAL'
  | 'PAGA'
  | 'CANCELADA'
  | 'EM_AUDITORIA'
  | 'APROVADA'
  | 'GLOSADA';

export interface FaturaFornecedorPagamento {
  id: string;
  fatura_fornecedor_id: string;
  conta_bancaria_id?: string | null;
  empresa_id?: number | null;
  data_pagamento: string;
  valor_pago: number;
  observacao?: string | null;
  comprovante_url?: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  conta_bancaria?: ContaBancaria;
  empresa?: Empresa;
}

export interface FaturaFornecedorConvenio {
  id: string;
  convenio_id: string;
  mes_competencia: number;
  ano_competencia: number;
  tipo_periodo?: 'MENSAL' | 'QUINZENAL' | 'SEMANAL';
  numero_periodo?: number;
  quinzena?: number | null;
  data_inicio_apuracao?: string | null;
  data_fim_apuracao?: string | null;
  data_vencimento: string;
  valor_total_fatura: number;
  status: StatusFaturaFornecedorConvenio;
  empresa_id?: number | null;
  conta_bancaria_id?: string | null;
  lote_pagamento_id?: string | null;
  data_pagamento?: string | null;
  valor_pago?: number | null;
  is_previsao?: boolean;
  comprovante_url?: string | null;
  observacoes?: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  convenio?: Convenio;
  empresa?: Empresa;
  conta_bancaria?: ContaBancaria;
  pagamentos?: FaturaFornecedorPagamento[];
}

export interface LotePagamento {
  id: string;
  conta_bancaria_origem_id: string;
  data_pagamento: string;
  valor_total_pago: number;
  observacao?: string | null;
  criado_por?: string | null;
  created_at?: string;
  updated_at?: string;
  conta_bancaria_origem?: ContaBancaria;
}

export interface ContaPagarItem {
  id: string;
  tipo: TipoContaPagarType;
  descricao: string;
  categoria: string;
  empresa_id?: number | null;
  empresa_nome?: string;
  conta_bancaria_id?: string | null;
  conta_bancaria_nome?: string;
  data_vencimento: string;
  data_pagamento?: string | null;
  valor_previsto: number;
  valor_pago: number;
  saldo_pendente: number;
  status: string;
  is_previsao: boolean;
  lote_pagamento_id?: string | null;
  grupo_parcelamento_id?: string | null;
  numero_parcela?: number | null;
  total_parcelas?: number | null;
  is_recorrente?: boolean;
  recorrencia_origem_id?: string | null;
  colaborador_id?: string | null;
  colaborador_nome?: string | null;
  mes_competencia?: number | null;
  ano_competencia?: number | null;
}

export type OrigemExtratoBancario =
  | "FATURA_CLIENTE"
  | "ENTRADA_AVULSA"
  | "DESPESA"
  | "CONVENIO"
  | "ADIANTAMENTO_COLABORADOR"
  | "SALARIO_COLABORADOR"
  | "SAIDA_AVULSA"
  | "TRANSFERENCIA_ENTRE_CONTAS";

export interface ExtratoBancarioItem {
  id: string;
  data: string;
  tipo: "ENTRADA" | "SAIDA";
  origem: OrigemExtratoBancario;
  origem_label: string;
  descricao: string;
  valor: number;
  saldo_apos: number;
  movimentacao_avulsa_id?: string | null;
}

export interface ExtratoBancarioResumo {
  saldo_anterior: number;
  total_entradas: number;
  total_saidas: number;
  resultado_periodo: number;
  saldo_final: number;
}

export interface ExtratoBancarioResponse {
  conta: ContaBancaria;
  periodo: { mes: number; ano: number };
  resumo: ExtratoBancarioResumo;
  itens: ExtratoBancarioItem[];
}

export interface ContasPagarKpis {
  total_a_pagar_mes: number;
  total_pago_mes: number;
  total_vencendo_hoje: number;
  total_atrasadas: number;
  total_semana: number;
  quantidade_pendentes: number;
  quantidade_pagas: number;
}

export interface AuditoriaConvenioResultado {
  convenio_id: string;
  convenio_nome: string;
  mes_competencia: number;
  ano_competencia: number;
  fatura_fornecedor?: FaturaFornecedorConvenio | null;
  total_fatura_fornecedor: number;
  total_descontado_motoboys: number;
  total_frota_propria: number;
  total_sem_vinculo: number;
  total_geral_lancamentos: number;
  saldo_a_cargo_embu: number;
  diferenca_nao_identificada: number;
  tem_risco_divergencia?: boolean;
  mensagem_risco?: string | null;
  lancamentos_motoboys: LancamentoConvenio[];
  lancamentos_frota_propria: LancamentoConvenio[];
  lancamentos_sem_vinculo: LancamentoConvenio[];
}

export interface ConvenioResumoItem {
  id: string;
  nome: string;
  ativo: boolean;
  empresa_id?: number | null;
  conta_bancaria_id?: string | null;
  total_consumido: number;
  total_motoboys: number;
  total_moto_embu_david: number;
  total_sem_vinculo: number;
  quantidade_lancamentos: number;
  total_colaboradores_distintos?: number;
  ticket_medio?: number;
  fatura_fornecedor?: {
    id: string;
    valor_total_fatura: number;
    data_vencimento: string;
    status: StatusFaturaFornecedorConvenio;
    saldo_embu: number;
    empresa_id?: number | null;
    conta_bancaria_id?: string | null;
    valor_pago?: number | null;
    data_pagamento?: string | null;
    is_previsao?: boolean;
    pagamentos?: FaturaFornecedorPagamento[];
  } | null;
}

export interface ResumoGeralConveniosResultado {
  periodo: { mes: number; ano: number };
  totais: {
    total_geral_consumido: number;
    total_motoboys: number;
    total_moto_embu_david: number;
    total_sem_vinculo: number;
    total_faturas_fornecedores: number;
    total_saldo_cargo_embu: number;
  };
  convenios: ConvenioResumoItem[];
  top_colaboradores?: Array<{
    colaborador_id: string;
    nome_completo: string;
    total_gasto: number;
    quantidade_lancamentos: number;
    convenios_utilizados: string[];
  }>;
  distribuicao_percentual?: Array<{
    convenio_id: string;
    nome: string;
    percentual: number;
    total: number;
  }>;
}

export interface AgingRecebiveisFaixa {
  faixa: 'A_VENCER' | 'ATRASO_1_15' | 'ATRASO_16_30' | 'ATRASO_MAIOR_30';
  descricao: string;
  quantidade_faturas: number;
  valor_total: number;
}

export interface AgingRecebiveisResultado {
  periodo?: { mes?: number; ano?: number };
  capital_giro_retido_rua: number;
  total_a_vencer: number;
  total_vencido: number;
  total_geral_pendente: number;
  faixas: AgingRecebiveisFaixa[];
  faturas_atrasadas: FaturaCliente[];
}

export interface BloqueioConvenio {
  id: string;
  colaborador_id: string;
  convenio_id: string | null;
  motivo: string | null;
  criado_em: string;
  criado_por?: string | null;
  criado_por_usuario?: {
    id: string;
    nome_completo: string;
  } | null;
  convenio?: {
    id: string;
    nome: string;
  } | null;
  colaborador?: {
    id: string;
    nome_completo: string;
    cpf?: string;
    status?: string;
  } | null;
}

export interface BloqueiosColaboradorResultado {
  colaborador_id: string;
  bloqueio_geral: boolean;
  convenios_bloqueados_ids: string[];
  motivo: string | null;
  bloqueios: BloqueioConvenio[];
}

export interface ElegibilidadeConvenioResultado {
  bloqueado: boolean;
  tipo_bloqueio?: 'MANUAL' | 'LIMITE_MARGEM' | null;
  motivo?: string | null;
  teto_limite?: number;
  saldo_disponivel?: number;
  total_gasto_mes?: number;
}

