import { BellRing } from "lucide-react";
import { Banner } from "@/components/ui/Banner";
import { messages } from "@/constants/messages";

interface NotificacaoTentativasBannerProps {
  permissao: NotificationPermission | null;
  onAtivar: () => void;
}

export function NotificacaoTentativasBanner({ permissao, onAtivar }: NotificacaoTentativasBannerProps) {
  if (permissao === "default") {
    return (
      <Banner
        variant="info"
        icon={BellRing}
        title={messages.ponto.bloqueio.ativarNotificacoesTitulo}
        description={messages.ponto.bloqueio.ativarNotificacoesDescricao}
        action={{ label: messages.ponto.bloqueio.ativarNotificacoesAcao, onClick: onAtivar }}
      />
    );
  }

  if (permissao === "denied") {
    return (
      <Banner
        variant="warning"
        icon={BellRing}
        title={messages.ponto.bloqueio.notificacoesNegadasTitulo}
        description={messages.ponto.bloqueio.notificacoesNegadasDescricao}
      />
    );
  }

  return null;
}
