import { useEffect, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';

// Tempo máximo à espera que o excerto comece a tocar (rede lenta ou erro no áudio)
const LOAD_TIMEOUT_MS = 10000;

// Toca o excerto (previewUrl do iTunes) enquanto `playing` for true.
// maxSeconds: corta o excerto ao fim de N segundos de áudio (modos de dificuldade).
// Usa o tempo real de reprodução (currentTime), por isso o tempo de carregamento não conta.
// Devolve:
// - started:     o áudio já começou a tocar
// - ended:       o excerto chegou ao limite (ou ao fim do ficheiro)
// - failed:      o áudio não começou a tocar a tempo (ou deu erro)
// - currentTime: segundos de áudio já tocados
// Fica isolado aqui para ser fácil trocar de biblioteca de áudio.
export default function useSnippet(url, playing = true, maxSeconds = null) {
  const player = useAudioPlayer(null, { updateInterval: 100 });
  const status = useAudioPlayerStatus(player);
  const [finished, setFinished] = useState(false);
  const [failed, setFailed] = useState(false);

  const currentTime = status.currentTime || 0;
  const started = currentTime > 0;
  const ended = finished || (maxSeconds != null && currentTime >= maxSeconds);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!url) return undefined;
    setFinished(false);
    setFailed(false);
    try {
      player.replace(url);
      player.play();
    } catch (e) {
      setFailed(true);
    }
    return () => {
      try {
        player.pause();
      } catch (e) {}
    };
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps

  // O ficheiro acabou antes do limite (alguns excertos do iTunes têm menos de 30 s)
  useEffect(() => {
    if (status.didJustFinish) setFinished(true);
  }, [status.didJustFinish]);

  // Erro no áudio, ou o excerto não começou a tocar dentro do tempo de espera
  useEffect(() => {
    if (status.error) setFailed(true);
  }, [status.error]);
  useEffect(() => {
    if (!url || started) return undefined;
    const id = setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(id);
  }, [url, started]);

  // Pára quando a ronda acaba (respondeu) ou quando o excerto chega ao limite
  useEffect(() => {
    if (!playing || ended) {
      try {
        player.pause();
      } catch (e) {}
    }
  }, [playing, ended]); // eslint-disable-line react-hooks/exhaustive-deps

  return { started, ended, failed, currentTime };
}
