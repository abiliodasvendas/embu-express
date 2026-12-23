import { PERMISSIONS } from "@/constants/permissions.enum";
import { useClients } from "@/hooks/api/useClients";
import { usePermissions } from "@/hooks/business/usePermissions";

export function useClientSelection(currentClientId?: number | null, options?: { enabled?: boolean }) {
  const { can } = usePermissions();

  return useClients(
    { 
      ativo: "true", 
      includeId: currentClientId ? currentClientId.toString() : undefined 
    }, 
    {
      enabled: can(PERMISSIONS.CLIENTES.VER) && (options?.enabled ?? true),
      refetchOnMount: options?.enabled === true ? true : undefined
    }
  );
}
