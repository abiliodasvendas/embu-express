import { useMemo } from "react";
import { PERMISSIONS } from "@/constants/permissions.enum";
import { useRoles } from "@/hooks/api/useCollaborators";
import { usePermissions } from "@/hooks/business/usePermissions";
import { canManageRole } from "@/utils/auth/hierarchy";

export function useRoleSelection() {
  const { can, roleName } = usePermissions();
  const { data: roles = [], ...query } = useRoles();
  const podeVerTodosOsCargos = can(PERMISSIONS.PERFIS.VER);

  const cargosPermitidos = useMemo(
    () => roles.filter((role) => podeVerTodosOsCargos || canManageRole(roleName, role.nome)),
    [roles, podeVerTodosOsCargos, roleName]
  );

  return { ...query, data: cargosPermitidos };
}
