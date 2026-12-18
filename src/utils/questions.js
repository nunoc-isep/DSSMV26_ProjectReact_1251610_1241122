import { shuffle } from './shuffle';

export const MAX_ROUNDS = 10;
export const MIN_SONGS = 4; // 1 certa + 3 erradas

// Uma pergunta por música; as 3 opções erradas vêm das outras músicas do desafio
export function buildQuestions(songs) {
  return shuffle(songs)
    .slice(0, MAX_ROUNDS)
    .map((song) => {
      const wrong = shuffle(songs.filter((s) => s.itunesId !== song.itunesId)).slice(0, 3);
      const options = shuffle([song, ...wrong]);
      return {
        id: song.itunesId,
        previewUrl: song.previewUrl,
        genero: song.genero || 'Outro', // género da música (conta para o ranking por género)
        options: options.map((o) => `${o.titulo} · ${o.artista}`),
        correct: options.findIndex((o) => o.itunesId === song.itunesId),
      };
    });
}
