// Pontuação por rapidez: 100 pontos por acertar + até 900 consoante o tempo que sobra.
export function calculatePoints(secondsLeft, totalSeconds) {
  const ratio = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  return Math.round(100 + 900 * ratio);
}
