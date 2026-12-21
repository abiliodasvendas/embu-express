import { ContaBancariaComSaldo } from "@/types/database";

export interface ResumoKpisContasBancarias {
  saldoAtual: number;
  saldoProjetado: number;
  entradasRealizadas: number;
  entradasPrevistas: number;
  saidasRealizadas: number;
  saidasPrevistas: number;
  totalContas: number;
}

const KPIS_ZERADOS: ResumoKpisContasBancarias = {
  saldoAtual: 0,
  saldoProjetado: 0,
  entradasRealizadas: 0,
  entradasPrevistas: 0,
  saidasRealizadas: 0,
  saidasPrevistas: 0,
  totalContas: 0,
};

export function calcularKpisContasBancarias(contas: ContaBancariaComSaldo[]): ResumoKpisContasBancarias {
  return contas.reduce<ResumoKpisContasBancarias>(
    (acc, conta) => ({
      saldoAtual: acc.saldoAtual + (conta.saldo_atual || 0),
      saldoProjetado: acc.saldoProjetado + (conta.saldo_projetado || 0),
      entradasRealizadas:
        acc.entradasRealizadas + (conta.total_entradas_realizadas || 0) - (conta.total_transferencias_entrada || 0),
      entradasPrevistas: acc.entradasPrevistas + (conta.total_entradas_previstas || 0),
      saidasRealizadas:
        acc.saidasRealizadas + (conta.total_saidas_realizadas || 0) - (conta.total_transferencias_saida || 0),
      saidasPrevistas: acc.saidasPrevistas + (conta.total_saidas_previstas || 0),
      totalContas: acc.totalContas + 1,
    }),
    KPIS_ZERADOS
  );
}
