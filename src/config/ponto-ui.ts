import { Users, Clock, Hourglass, PlayCircle, LogOut, AlertTriangle, Timer } from "lucide-react";
import { ManagementStatus } from "@/types/enums";
import { LucideIcon } from "lucide-react";

export interface PontoStatusConfig {
  label: string;
  titulo?: string;
  color: string;
  bg: string;
  icon: LucideIcon;
  border: string;
  borderSide: string;
}

export const PONTO_STATUS_UI_CONFIG: Record<ManagementStatus, PontoStatusConfig> = {
  [ManagementStatus.ALL]: { label: "Todos", color: "text-primary", bg: "bg-primary/5", border: "border-primary", borderSide: "bg-primary", icon: Users },
  [ManagementStatus.LATE]: { label: "Fora do Previsto", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-500", borderSide: "bg-amber-500", icon: Clock },
  [ManagementStatus.STARTING_SOON]: { label: "Prestes a iniciar", color: "text-blue-700", bg: "bg-blue-100", border: "border-blue-600", borderSide: "bg-blue-600", icon: Hourglass },
  [ManagementStatus.WORKING]: { label: "Em Atividade", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-500", borderSide: "bg-emerald-500", icon: PlayCircle },
  [ManagementStatus.OVERTIME]: { label: "Tempo Adicional", color: "text-sky-600", bg: "bg-sky-50", border: "border-sky-400", borderSide: "bg-sky-500", icon: Timer },
  [ManagementStatus.DONE]: { label: "Finalizado", color: "text-gray-400", bg: "bg-gray-100", border: "border-gray-500", borderSide: "bg-gray-400", icon: LogOut },
  [ManagementStatus.WAITING]: { label: "Aguar. Início", titulo: "Aguardando Início", color: "text-sky-600", bg: "bg-sky-50", border: "border-sky-300", borderSide: "bg-sky-400", icon: Clock },
  [ManagementStatus.ABSENT]: { label: "Sem Atividade", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-500", borderSide: "bg-rose-500", icon: AlertTriangle },
};
