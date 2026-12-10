import { useMemo } from "react";
import { useCollaborators } from "@/hooks/api/useCollaborators";
import { Usuario } from "@/types/database";
import { StatusUsuario } from "@/types/enums";
import { isMotoboyOrFiscal } from "@/utils/business/roles";
import { UsuarioResumo } from "@/types/crm";

export function useResponsaveisLead(): UsuarioResumo[] {
  const { data } = useCollaborators({ all: true });

  return useMemo(() => {
    const usuarios: Usuario[] = Array.isArray(data) ? data : data?.data ?? [];
    return usuarios
      .filter((usuario) => usuario.status === StatusUsuario.ATIVO && !isMotoboyOrFiscal(usuario.perfil?.nome))
      .map((usuario) => ({ id: usuario.id, nome_completo: usuario.nome_completo }))
      .sort((a, b) => a.nome_completo.localeCompare(b.nome_completo));
  }, [data]);
}
