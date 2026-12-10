export const MENU_CATEGORIES = {
  PONTO: "Atividade",
  COLABORADORES: "Colaboradores",
  CADASTROS: "Cadastros",
  FINANCEIRO: "Financeiro",
  CRM: "CRM",
  SISTEMA: "Sistema",
} as const;

export type MenuCategory = typeof MENU_CATEGORIES[keyof typeof MENU_CATEGORIES];

export const MENU_BADGES = {
  CRM_MOTOBOYS_NOVOS: "CRM_MOTOBOYS_NOVOS",
  CRM_CLIENTES_NOVOS: "CRM_CLIENTES_NOVOS",
} as const;

export type MenuBadge = typeof MENU_BADGES[keyof typeof MENU_BADGES];
