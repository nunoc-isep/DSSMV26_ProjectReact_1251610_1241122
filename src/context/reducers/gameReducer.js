import ActionTypes from '../ActionTypes';
import { calculatePoints } from '../../utils/scoring';

const TOTAL_SECONDS = 30;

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
};

export default function gameReducer(state = initialGameState, action) {
  switch (action.type) {
    case ActionTypes.GAME_LOAD_STARTED:
      return { ...initialGameState, status: 'loading', challengeId: action.payload.challengeId };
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
      return {
        ...state,
        selected: index,
        hits: correct ? state.hits + 1 : state.hits,
        genreHits: correct ? { ...state.genreHits, [genero]: (state.genreHits[genero] || 0) + 1 } : state.genreHits,
        points: correct ? state.points + calculatePoints(secondsLeft, TOTAL_SECONDS) : state.points,
      };
    }
    case ActionTypes.GAME_NEXT: {
      const last = state.round + 1 >= state.questions.length;
      return last ? { ...state, status: 'finished' } : { ...state, round: state.round + 1, selected: null };
    }
    case ActionTypes.GAME_RESET:
      return initialGameState;
    default:
      return state;
  }
}
