import { MENU_BADGES, MENU_CATEGORIES, MenuBadge, MenuCategory } from "@/constants/menu.constants";
import { PermissionKey, PERMISSIONS, ROLES } from "@/constants/permissions.enum";
import { ROUTES } from "@/constants/routes";
import {
    AlertCircle,
    Banknote,
    Briefcase,
    Building,
    Cake,
    Clock,
    FileText,
    Home,
    Settings,
    Users,
    Package,
    MapPin,
    MessageSquare,
    Handshake,
    Receipt,
    CreditCard,
    ShieldCheck,
    Landmark,
    Bike,
    Store,
    LucideIcon
} from "lucide-react";

export interface PageItem {
    title: string;
    href: string;
    icon: LucideIcon;
    permissionKey?: PermissionKey | PermissionKey[];
    allowedRoles?: readonly string[] | string[];
    category?: MenuCategory;
    badge?: MenuBadge;
}

export const pagesItems: PageItem[] = [
    {
        title: "Início",
        href: ROUTES.PRIVATE.INICIO,
        icon: Home,
        permissionKey: PERMISSIONS.PONTO.ADMIN_VER,
    },
    {
        title: "Registrar Atividade",
        href: ROUTES.PRIVATE.REGISTRAR_ATIVIDADE,
        icon: Clock,
    },
    {
        title: "Ver Todos",
        href: ROUTES.PRIVATE.COLABORADORES,
        icon: Users,
        permissionKey: PERMISSIONS.USUARIOS.VER,
        category: MENU_CATEGORIES.COLABORADORES,
    },
    {
        title: "Aniversariantes",
        href: ROUTES.PRIVATE.ANIVERSARIANTES,
        icon: Cake,
        permissionKey: PERMISSIONS.ANIVERSARIANTES.VER,
        category: MENU_CATEGORIES.COLABORADORES,
    },
    {
        title: "Controle de Atividade",
        href: ROUTES.PRIVATE.CONTROLE_ATIVIDADE_DIARIO,
        icon: Clock,
        permissionKey: PERMISSIONS.PONTO.ADMIN_VER,
        category: MENU_CATEGORIES.PONTO
    },
    {
        title: "Espelho de Atividade",
        href: ROUTES.PRIVATE.ESPELHO_ATIVIDADE,
        icon: FileText,
        category: MENU_CATEGORIES.PONTO
    },
    {
        title: "Mapa de Atividade",
        href: ROUTES.PRIVATE.MAPA_ATIVIDADE,
        icon: MapPin,
        permissionKey: PERMISSIONS.PONTO.ADMIN_VER,
        category: MENU_CATEGORIES.PONTO
    },
    {
        title: "Clientes",
        href: ROUTES.PRIVATE.CLIENTES,
        icon: Briefcase,
        permissionKey: PERMISSIONS.CLIENTES.VER,
    },
    {
        title: "Motoboys",
        href: ROUTES.PRIVATE.CRM_MOTOBOYS,
        icon: Bike,
        permissionKey: PERMISSIONS.CRM_MOTOBOYS.VER,
        category: MENU_CATEGORIES.CRM,
        badge: MENU_BADGES.CRM_MOTOBOYS_NOVOS,
    },
    {
        title: "Clientes",
        href: ROUTES.PRIVATE.CRM_CLIENTES,
        icon: Store,
        permissionKey: PERMISSIONS.CRM_CLIENTES.VER,
        category: MENU_CATEGORIES.CRM,
        badge: MENU_BADGES.CRM_CLIENTES_NOVOS,
    },
    {
        title: "Fechamento Financeiro",
        href: ROUTES.PRIVATE.FECHAMENTO_FINANCEIRO,
        icon: Banknote,
        category: MENU_CATEGORIES.COLABORADORES,
    },
    {
        title: "Contas a Receber",
        href: ROUTES.PRIVATE.FATURAMENTO,
        icon: Receipt,
        permissionKey: [
            PERMISSIONS.FATURAMENTO.VER,
            PERMISSIONS.MOVIMENTACOES_AVULSAS.VER,
        ],
        category: MENU_CATEGORIES.FINANCEIRO,
    },
    {
        title: "Contas a Pagar",
        href: ROUTES.PRIVATE.CONTAS_PAGAR,
        icon: CreditCard,
        permissionKey: PERMISSIONS.DESPESAS.VER,
        category: MENU_CATEGORIES.FINANCEIRO,
    },
    {
        title: "Contas Bancárias",
        href: ROUTES.PRIVATE.CONTAS_BANCARIAS,
        icon: Landmark,
        permissionKey: PERMISSIONS.CONTAS_BANCARIAS.VER,
        category: MENU_CATEGORIES.FINANCEIRO,
    },
    {
        title: "Relatórios",
        href: ROUTES.PRIVATE.RELATORIOS,
        icon: Banknote,
        permissionKey: [
            PERMISSIONS.DRE.VER,
            PERMISSIONS.FLUXO_CAIXA.VER,
            PERMISSIONS.FINANCEIRO.EXTRATO,
            PERMISSIONS.FINANCEIRO.FECHAR,
        ],
        category: MENU_CATEGORIES.FINANCEIRO,
    },
    {
        title: "Ocorrências",
        href: ROUTES.PRIVATE.OCORRENCIAS,
        icon: AlertCircle,
        permissionKey: PERMISSIONS.OCORRENCIAS.VER,
        category: MENU_CATEGORIES.COLABORADORES,
    },
    {
        title: "Empresas",
        href: ROUTES.PRIVATE.EMPRESAS,
        icon: Building,
        permissionKey: PERMISSIONS.EMPRESAS.VER,
        category: MENU_CATEGORIES.CADASTROS
    },
    {
        title: "Feriados",
        href: ROUTES.PRIVATE.FERIADOS,
        icon: Building,
        permissionKey: PERMISSIONS.CONFIGURACAO.VER,
        category: MENU_CATEGORIES.CADASTROS
    },
    {
        title: "Itens e Equipamentos",
        href: ROUTES.PRIVATE.EQUIPAMENTOS,
        icon: Package,
        permissionKey: PERMISSIONS.EQUIPAMENTOS.VER,
        category: MENU_CATEGORIES.CADASTROS
    },
    {
        title: "Perfis",
        href: ROUTES.PRIVATE.PERFIS,
        icon: Users,
        permissionKey: PERMISSIONS.PERFIS.VER,
        category: MENU_CATEGORIES.CADASTROS
    },
    {
        title: "Convênios",
        href: ROUTES.PRIVATE.CONVENIOS,
        icon: Handshake,
        permissionKey: PERMISSIONS.CONVENIOS.VER,
    },
    {
        title: "Configurações",
        href: ROUTES.PRIVATE.CONFIGURACOES,
        icon: Settings,
        permissionKey: PERMISSIONS.CONFIGURACAO.VER,
    },
    {
        title: "Suporte e Chamados",
        href: ROUTES.PRIVATE.CHAMADOS,
        icon: MessageSquare,
        permissionKey: PERMISSIONS.CHAMADOS.VER,
    },
];


