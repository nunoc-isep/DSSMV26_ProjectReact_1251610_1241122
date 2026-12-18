// Modos de dificuldade. Em cada modo:
// - snippetSeconds: duração do excerto. Só se pode responder enquanto o excerto está a tocar,
//   por isso é também o tempo para responder.
// - multiplier: os modos mais difíceis dão mais pontos (os pontos de cada acerto são multiplicados).
// Para afinar um modo basta alterar estes dois valores.
export const DIFFICULTIES = Object.freeze({
  facil: { id: 'facil', label: 'Fácil', snippetSeconds: 30, multiplier: 1 }, // excerto completo do iTunes
  medio: { id: 'medio', label: 'Médio', snippetSeconds: 10, multiplier: 1.5 },
  dificil: { id: 'dificil', label: 'Difícil', snippetSeconds: 5, multiplier: 2 },
});

export const DIFFICULTY_IDS = ['facil', 'medio', 'dificil'];
export const DEFAULT_DIFFICULTY = 'facil';

export const isDifficulty = (id) => DIFFICULTY_IDS.includes(id);

export const difficultyOf = (id) => DIFFICULTIES[id] || DIFFICULTIES[DEFAULT_DIFFICULTY];
export const difficultyLabel = (id) => difficultyOf(id).label;
export const snippetSecondsOf = (id) => difficultyOf(id).snippetSeconds;
export const multiplierOf = (id) => difficultyOf(id).multiplier;

// Multiplicador para mostrar ao jogador, ex.: "×1,5"
export const formatMultiplier = (id) => `×${String(multiplierOf(id)).replace('.', ',')}`;

// O ChipRow trabalha com textos: converte entre o texto do chip e o id do modo
export const DIFFICULTY_LABELS = DIFFICULTY_IDS.map((id) => DIFFICULTIES[id].label);
export const difficultyFromLabel = (label) => DIFFICULTY_IDS.find((id) => DIFFICULTIES[id].label === label) || DEFAULT_DIFFICULTY;
