export type TomValorCaixa = "positivo" | "negativo" | "neutro";

export function obterTomPorSinal(valor: number): TomValorCaixa {
  if (valor > 0) return "positivo";
  if (valor < 0) return "negativo";
  return "neutro";
}

export function obterTomSaldo(valor: number): TomValorCaixa {
  return valor < 0 ? "negativo" : "neutro";
}
