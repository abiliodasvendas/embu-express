export const PERMISSIONS = {
    USUARIOS: {
        VER: 'usuarios:ver',
        CRIAR: 'usuarios:criar',
        EDITAR: 'usuarios:editar',
        DELETAR: 'usuarios:deletar',
        STATUS: 'usuarios:status',
    },
    PERFIS: {
        VER: 'perfis:ver',
        CRIAR: 'perfis:criar',
        EDITAR: 'perfis:editar',
        DELETAR: 'perfis:deletar',
    },
    CLIENTES: {
        VER: 'clientes:ver',
        CRIAR: 'clientes:criar',
        EDITAR: 'clientes:editar',
        DELETAR: 'clientes:deletar',
        STATUS: 'clientes:status',
    },
    EMPRESAS: {
        VER: 'empresas:ver',
        CRIAR: 'empresas:criar',
        EDITAR: 'empresas:editar',
        DELETAR: 'empresas:deletar',
        STATUS: 'empresas:status',
    },
    PONTO: {
        ADMIN_VER: 'ponto:admin_ver',
        ADMIN_CRIAR: 'ponto:admin_criar',
        ADMIN_EDITAR: 'ponto:admin_editar',
        ADMIN_DELETAR: 'ponto:admin_deletar',
        VER_MEU: 'ponto:ver_meu',
    },
    CONFIGURACAO: {
        VER: "configuracoes:ver",
        EDITAR: "configuracoes:editar",
    } as const,
    OCORRENCIAS: {
        VER: "ocorrencias:ver",
        CRIAR: "ocorrencias:criar",
        EDITAR: "ocorrencias:editar",
        DELETAR: "ocorrencias:deletar",
        TIPOS: "ocorrencias:tipos",
    } as const,
    FINANCEIRO: {
        EXTRATO: "financeiro:extrato",
        FECHAR: "financeiro:fechar",
        PAGAR: "financeiro:pagar",
        VER_MEU: 'financeiro:ver_meu',
    } as const,
    EQUIPAMENTOS: {
        VER: 'equipamentos:ver',
        EDITAR: 'equipamentos:editar',
    } as const,
    CHAMADOS: {
        VER: 'chamados:ver',
        CRIAR: 'chamados:criar',
        STATUS: 'chamados:status',
        DELETAR: 'chamados:deletar',
    } as const,
    CONVENIOS: {
        VER: 'convenios:ver',
        EDITAR: 'convenios:editar',
    } as const,
    FATURAMENTO: {
        VER: 'faturamento:ver',
        EDITAR: 'faturamento:editar',
    } as const,
    DRE: {
        VER: 'dre:ver',
    } as const,
    FLUXO_CAIXA: {
        VER: 'fluxo_caixa:ver',
        EDITAR: 'fluxo_caixa:editar',
    } as const,
    DESPESAS: {
        VER: 'despesas:ver',
        EDITAR: 'despesas:editar',
    } as const,
    RETAGUARDA: {
        VER: 'retaguarda:ver',
        ALOCAR: 'retaguarda:alocar',
    } as const,
    MOVIMENTACOES_AVULSAS: {
        VER: 'movimentacoes_avulsas:ver',
        EDITAR: 'movimentacoes_avulsas:editar',
    } as const,
    CONTAS_BANCARIAS: {
        VER: 'contas_bancarias:ver',
        EDITAR: 'contas_bancarias:editar',
    } as const,
    ANIVERSARIANTES: {
        VER: 'aniversariantes:ver',
    } as const,
    CRM_MOTOBOYS: {
        VER: 'crm_motoboys:ver',
        EDITAR: 'crm_motoboys:editar',
    } as const,
    CRM_CLIENTES: {
        VER: 'crm_clientes:ver',
        EDITAR: 'crm_clientes:editar',
    } as const,
} as const;

export const ROLES = {
    SUPER_ADMIN: 'super_admin',
    ADMIN: 'admin',
    MOTOBOY: 'motoboy',
    FISCAL: 'fiscal',
    CLIENTE: 'cliente',
} as const;

export const PROTECTED_ROLES_NAMES = [
    ROLES.SUPER_ADMIN,
    ROLES.ADMIN,
    ROLES.CLIENTE,
    ROLES.MOTOBOY,
    ROLES.FISCAL
];

type ObjectValues<T> = T[keyof T];
export type PermissionKey = ObjectValues<{
    [K in keyof typeof PERMISSIONS]: ObjectValues<typeof PERMISSIONS[K]>;
}>;
