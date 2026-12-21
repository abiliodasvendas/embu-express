import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { messages } from "@/constants/messages";
import { useTentativasBloqueadas } from "@/hooks/api/useTentativasBloqueadas";
import { filtrarTentativasNaoNotificadas } from "@/hooks/business/pontoBloqueioHelper";
import { TentativaInicioBloqueada } from "@/types/ponto-bloqueio";
import { getLocalDate } from "@/utils/date";
import { formatTime } from "@/utils/ponto";
import { interpolarMensagem } from "@/utils/string";

const STORAGE_PREFIXO = "embu:tentativas-bloqueadas-notificadas:";
const NOTIFICACAO_TAG_PREFIXO = "tentativa-bloqueada-";

const isNotificacaoSuportada = (): boolean => typeof window !== "undefined" && "Notification" in window;

const lerIdsNotificados = (dataReferencia: string): Set<string> => {
  try {
    const salvo = localStorage.getItem(STORAGE_PREFIXO + dataReferencia);
    return new Set<string>(salvo ? (JSON.parse(salvo) as string[]) : []);
  } catch {
    return new Set<string>();
  }
};

const salvarIdsNotificados = (dataReferencia: string, ids: Set<string>) => {
  localStorage.setItem(STORAGE_PREFIXO + dataReferencia, JSON.stringify(Array.from(ids)));
};

const montarDescricao = (tentativa: TentativaInicioBloqueada): string =>
  interpolarMensagem(messages.ponto.bloqueio.notificacaoDescricao, {
    nome: tentativa.usuario_nome ?? "",
    cliente: tentativa.cliente_nome ?? messages.ponto.bloqueio.clienteNaoIdentificado,
    hora: formatTime(tentativa.tentado_em),
  });

export function useAlertaTentativasBloqueadas(enabled: boolean) {
  const dataReferencia = getLocalDate();
  const { data: tentativas = [] } = useTentativasBloqueadas(dataReferencia, enabled);
  const [permissao, setPermissao] = useState<NotificationPermission | null>(
    isNotificacaoSuportada() ? Notification.permission : null
  );
  const idsNotificadosRef = useRef<Set<string>>(lerIdsNotificados(dataReferencia));
  const dataCarregadaRef = useRef(dataReferencia);

  useEffect(() => {
    if (dataCarregadaRef.current === dataReferencia) return;
    dataCarregadaRef.current = dataReferencia;
    idsNotificadosRef.current = lerIdsNotificados(dataReferencia);
  }, [dataReferencia]);

  useEffect(() => {
    if (!enabled) return;
    const novas = filtrarTentativasNaoNotificadas(tentativas, idsNotificadosRef.current);
    if (novas.length === 0) return;

    novas.forEach((tentativa) => {
      const descricao = montarDescricao(tentativa);
      toast.error(messages.ponto.bloqueio.notificacaoTitulo, { description: descricao });

      if (permissao === "granted") {
        const notificacao = new Notification(messages.ponto.bloqueio.notificacaoTitulo, {
          body: descricao,
          tag: NOTIFICACAO_TAG_PREFIXO + tentativa.id,
          requireInteraction: true,
        });
        notificacao.onclick = () => {
          window.focus();
          notificacao.close();
        };
      }

      idsNotificadosRef.current.add(tentativa.id);
    });

    salvarIdsNotificados(dataReferencia, idsNotificadosRef.current);
  }, [tentativas, enabled, permissao, dataReferencia]);

  const solicitarPermissao = useCallback(async () => {
    if (!isNotificacaoSuportada()) return;
    const resultado = await Notification.requestPermission();
    setPermissao(resultado);
  }, []);

  return {
    permissao,
    isSuportado: permissao !== null,
    solicitarPermissao,
  };
}
