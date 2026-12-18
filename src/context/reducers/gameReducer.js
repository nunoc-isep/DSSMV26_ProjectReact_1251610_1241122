import ActionTypes from '../ActionTypes';
import { calculatePoints } from '../../utils/scoring';
import { DEFAULT_DIFFICULTY, difficultyOf, isDifficulty } from '../../utils/difficulty';

// status: 'idle' | 'loading' | 'ready' | 'finished' | 'error'
export const initialGameState = {
  status: 'idle',
  challengeId: null,
  questions: [],
  round: 0,
  points: 0,
  hits: 0,
  genreHits: {}, // acertos por género da música, ex.: { Rock: 3, Metal: 2 }
  selected: null, // índice escolhido; -1 = acabou o tempo
  error: null,
  difficulty: DEFAULT_DIFFICULTY, // modo escolhido: duração do excerto e multiplicador de pontos
};

export default function gameReducer(state = initialGameState, action) {
  switch (action.type) {
    case ActionTypes.GAME_LOAD_STARTED:
      // Começa um jogo novo, mas mantém o modo de dificuldade escolhido
      return { ...initialGameState, difficulty: state.difficulty, status: 'loading', challengeId: action.payload.challengeId };
    case ActionTypes.GAME_LOAD_SUCCESS:
      return { ...state, status: 'ready', questions: action.payload.questions };
    case ActionTypes.GAME_LOAD_FAILURE:
      return { ...state, status: 'error', error: action.payload.error };
    case ActionTypes.GAME_ANSWER: {
      if (state.status !== 'ready' || state.selected !== null) return state;
      const { index, secondsLeft } = action.payload;
      const question = state.questions[state.round];
      const correct = index === question.correct;
      const genero = question.genero || 'Outro';
      // secondsLeft conta dentro do excerto do modo; os modos mais difíceis multiplicam os pontos
      const { snippetSeconds, multiplier } = difficultyOf(state.difficulty);
      return {
        ...state,
        selected: index,
        hits: correct ? state.hits + 1 : state.hits,
        genreHits: correct ? { ...state.genreHits, [genero]: (state.genreHits[genero] || 0) + 1 } : state.genreHits,
        points: correct ? state.points + calculatePoints(secondsLeft, snippetSeconds, multiplier) : state.points,
      };
    }
    case ActionTypes.GAME_NEXT: {
      const last = state.round + 1 >= state.questions.length;
      return last ? { ...state, status: 'finished' } : { ...state, round: state.round + 1, selected: null };
    }
    case ActionTypes.GAME_RESET:
      return { ...initialGameState, difficulty: state.difficulty };
    case ActionTypes.GAME_SET_DIFFICULTY:
      // Só se muda o modo fora de um jogo, e só para um modo válido
      if (state.status === 'ready' || !isDifficulty(action.payload.difficulty)) return state;
      return { ...state, difficulty: action.payload.difficulty };
    default:
      return state;
  }
}
