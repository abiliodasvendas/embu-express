import { useTimeRecord } from "@/hooks/api/useTimeRecord";
import { RegistroPonto } from "@/types/database";

export function useRegistroAtualizado(registro: RegistroPonto | null): RegistroPonto | null {
  const { data: atualizado } = useTimeRecord(registro?.entrada_hora ? registro.id : null);

  if (!registro || !atualizado) return registro;
  return { ...registro, ...atualizado, usuario: registro.usuario ?? atualizado.usuario };
}
