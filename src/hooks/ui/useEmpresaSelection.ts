import { PERMISSIONS } from "@/constants/permissions.enum";
import { useEmpresas } from "@/hooks/api/useEmpresas";
import { usePermissions } from "@/hooks/business/usePermissions";

export function useEmpresaSelection(
  filters?: Parameters<typeof useEmpresas>[0],
  options?: { enabled?: boolean }
) {
  const { can } = usePermissions();

  return useEmpresas(filters, {
    enabled: can(PERMISSIONS.EMPRESAS.VER) && (options?.enabled ?? true),
  });
}
