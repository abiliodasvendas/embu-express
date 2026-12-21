import { apiClient } from "./client";
import { IndicadoresCaixa } from "@/types/database";

export interface PontoFluxoDia {
  dia: number;
  data: string;
  entradas_projetadas: number;
  entradas_realizadas: number;
  saidas_projetadas: number;
  saidas_realizadas: number;
  saldo_projetado_acumulado: number;
  saldo_realizado_acumulado: number;
  eventos: string[];
}

export interface FluxoCaixaResponse {
  periodo: { mes: number; ano: number };
  empresa_id?: number | null;
  indicadores: IndicadoresCaixa;
  saldo_retido_convenios: number;
  curva_diaria: PontoFluxoDia[];
  config_dias: {
    dia_salarios: number;
    dia_vales: number;
  };
}

export const fluxoCaixaApi = {
  getFluxoCaixa: (mes: number, ano: number, empresa_id?: number): Promise<FluxoCaixaResponse> =>
    apiClient.get("/fluxo-caixa", { params: { mes, ano, empresa_id } }).then(res => res.data),
};
