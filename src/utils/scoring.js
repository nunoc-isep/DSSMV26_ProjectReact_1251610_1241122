// Pontuação por rapidez: 100 pontos por acertar + até 900 consoante o tempo que sobra,
// multiplicado pelo multiplicador do modo de dificuldade (Fácil ×1, Médio ×1,5, Difícil ×2).
export function calculatePoints(secondsLeft, totalSeconds, multiplier = 1) {
  const ratio = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  return Math.round((100 + 900 * ratio) * multiplier);
}
