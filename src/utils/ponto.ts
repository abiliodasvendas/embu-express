import { StatusVisualPonto, FilterOptions, ManagementStatus } from "@/types/enums";

export const getStatusLabel = (status: string | null, type: 'entrada' | 'saida') => {
    if (!status) return type === 'saida' ? "Em Atividade" : "Pendente";

    switch (status) {
        case StatusVisualPonto.VERDE: return "Dentro do Previsto";
        case StatusVisualPonto.AMARELO: return type === 'entrada' ? "Fora do Previsto" : "Tempo Adicional";
        case StatusVisualPonto.ANTECIPADA: return type === 'entrada' ? "Antecipada" : "Antecipada";
        case StatusVisualPonto.VERMELHO: return type === 'entrada' ? "Fora do Previsto (Crítico)" : "Tempo Adicional Excessivo";
        case StatusVisualPonto.CINZA: return "Aguardando";
        case StatusVisualPonto.EM_ANDAMENTO: return "Em Atividade";
        case StatusVisualPonto.PENDENTE: return "Saída Pendente";
        case StatusVisualPonto.AUSENTE: return "Sem Atividade";
        case FilterOptions.INICIOU: return "Iniciou";
        case FilterOptions.CONCLUIU: return "Concluiu";
        case FilterOptions.TRABALHANDO: return "Em Atividade";
        case ManagementStatus.OVERTIME: return "Tempo Adicional";
        default: return status;
    }
};

export const getStatusColorClass = (status: string | null, type?: 'entrada' | 'saida') => {
    switch (status) {
        case StatusVisualPonto.VERDE: return "bg-emerald-100 text-emerald-700 border-emerald-200";
        case StatusVisualPonto.AMARELO:
        case ManagementStatus.OVERTIME:
            return type === 'saida' || status === ManagementStatus.OVERTIME
                ? "bg-sky-100 text-sky-700 border-sky-200" // Hora Extra (Blue)
                : "bg-amber-100 text-amber-700 border-amber-200"; // Atraso (Amber/Yellow/Orange)
        case StatusVisualPonto.ANTECIPADA:
            return type === 'entrada'
                ? "bg-sky-100 text-sky-700 border-sky-200" // Entrada Antecipada (Blue)
                : "bg-orange-100 text-orange-700 border-orange-200"; // Saída Antecipada (Orange)
        case StatusVisualPonto.VERMELHO:
            return type === 'entrada'
                ? "bg-rose-100 text-rose-700 border-rose-200" // Atraso Crítico
                : "bg-indigo-900/10 text-indigo-800 border-indigo-200"; // HE Excessiva (Dark Blue)
        case StatusVisualPonto.AUSENTE:
            return "bg-rose-50 text-rose-700 border-rose-100"; // Ausente (Rose tone for both)
        case StatusVisualPonto.CINZA:
            return "bg-gray-100 text-gray-500 border-gray-200";
        case StatusVisualPonto.EM_ANDAMENTO: return "bg-blue-50 text-blue-600 border-blue-100";
        case FilterOptions.INICIOU: return "bg-sky-50 text-sky-600 border-sky-100";
        case FilterOptions.CONCLUIU: return "bg-indigo-50 text-indigo-700 border-indigo-100";
        case StatusVisualPonto.PENDENTE: return "bg-orange-50 text-orange-600 border-orange-100";
        default: return "bg-gray-100 text-gray-500 border-gray-200";
    }
};

export const formatTime = (isoString?: string | null) => {
    if (!isoString) return "--:--";
    const normalized = isoString.includes(' ') ? isoString.replace(' ', 'T') : isoString;
    const date = new Date(normalized);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};

export const calculateTotalTime = (entrada?: string | null, saida?: string | null, pausasMinutos: number = 0) => {
    if (!entrada || !saida) return null;
    const start = new Date(entrada);
    const end = new Date(saida);
    const totalMinutes = Math.floor((end.getTime() - start.getTime()) / 60000) - pausasMinutos;

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes}min`;
};

export const formatMinutes = (minutes: number, showSign: boolean = false) => {
    const roundedMin = Math.round(minutes);
    const absMin = Math.abs(roundedMin);
    const h = Math.floor(absMin / 60);
    const m = absMin % 60;
    const sign = roundedMin < 0 ? "-" : (showSign && roundedMin > 0 ? "+" : "");

    return `${sign}${h}h ${String(m).padStart(2, "0")}m`;
};
