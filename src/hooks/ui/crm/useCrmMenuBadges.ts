import { useLeadsResumo } from "@/hooks/api/useLeads";
import { usePermissions } from "@/hooks/business/usePermissions";
import { LEAD_TIPO_CONFIG } from "@/hooks/business/leadCrmHelper";
import { MENU_BADGES, MenuBadge } from "@/constants/menu.constants";
import { LeadClienteStatus, LeadMotoboyStatus, LeadTipo } from "@/types/enums";

export function useCrmMenuBadges(): Record<MenuBadge, number> {
  const { can } = usePermissions();
  const podeVerMotoboys = can(LEAD_TIPO_CONFIG[LeadTipo.MOTOBOY].permissaoVer);
  const podeVerClientes = can(LEAD_TIPO_CONFIG[LeadTipo.CLIENTE].permissaoVer);
  const { data: resumoMotoboys } = useLeadsResumo(LeadTipo.MOTOBOY, { enabled: podeVerMotoboys });
  const { data: resumoClientes } = useLeadsResumo(LeadTipo.CLIENTE, { enabled: podeVerClientes });

  return {
    [MENU_BADGES.CRM_MOTOBOYS_NOVOS]: resumoMotoboys?.por_status[LeadMotoboyStatus.NOVO] ?? 0,
    [MENU_BADGES.CRM_CLIENTES_NOVOS]: resumoClientes?.por_status[LeadClienteStatus.NOVO] ?? 0,
  };
}
