import ActionTypes from '../ActionTypes';

// byChallenge: { [challengeId]: { data, loading, error } }  -> entradas de cada desafio
// all:         { data, loading, error }                      -> entradas de todos os desafios (ranking por género)
export const initialScoresState = {
  byChallenge: {},
  all: { data: [], loading: false, error: null },
  saving: false,
  saveError: null,
};

const entryOf = (map, key) => map[key] || { data: [], loading: false, error: null };

export default function scoresReducer(state = initialScoresState, action) {
  switch (action.type) {
    case ActionTypes.FETCH_SCORES_STARTED: {
      const { challengeId } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { ...entryOf(state.byChallenge, challengeId), loading: true, error: null } } };
    }
    case ActionTypes.FETCH_SCORES_SUCCESS: {
      const { challengeId, data } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { data, loading: false, error: null } } };
    }
    case ActionTypes.FETCH_SCORES_FAILURE: {
      const { challengeId, error } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { ...entryOf(state.byChallenge, challengeId), loading: false, error } } };
    }

    case ActionTypes.FETCH_ALL_SCORES_STARTED:
      return { ...state, all: { ...state.all, loading: true, error: null } };
    case ActionTypes.FETCH_ALL_SCORES_SUCCESS:
      return { ...state, all: { data: action.payload.data, loading: false, error: null } };
    case ActionTypes.FETCH_ALL_SCORES_FAILURE:
      return { ...state, all: { ...state.all, loading: false, error: action.payload.error } };

    // Desafio apagado: as pontuações dele também saem da store
    case ActionTypes.DELETE_CHALLENGE_SUCCESS: {
      const { id } = action.payload;
      const { [id]: removed, ...byChallenge } = state.byChallenge;
      return { ...state, byChallenge, all: { ...state.all, data: state.all.data.filter((e) => e.challengeId !== id) } };
    }

    case ActionTypes.SAVE_SCORE_STARTED:
      return { ...state, saving: true, saveError: null };
    case ActionTypes.SAVE_SCORE_SUCCESS:
      return { ...state, saving: false };
    case ActionTypes.SAVE_SCORE_FAILURE:
      return { ...state, saving: false, saveError: action.payload.error };
    default:
      return state;
  }
}
