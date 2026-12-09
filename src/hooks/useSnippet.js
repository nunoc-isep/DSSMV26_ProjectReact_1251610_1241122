import { useEffect } from 'react';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';

// Toca o excerto (previewUrl do iTunes) enquanto `playing` for true.
// Fica isolado aqui para ser fácil trocar de biblioteca de áudio.
export default function useSnippet(url, playing = true) {
  const player = useAudioPlayer(null);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!url) return undefined;
    try {
      player.replace(url);
      player.play();
    } catch (e) {
      // sem som não deve rebentar o jogo
    }
    return () => {
      try {
        player.pause();
      } catch (e) {}
    };
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!playing) {
      try {
        player.pause();
      } catch (e) {}
    }
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps
}
