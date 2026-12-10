import ActionTypes from '../ActionTypes';

// byChallenge: { [challengeId]: { data, loading, error } }
export const initialScoresState = { byChallenge: {}, saving: false, saveError: null };

const entryOf = (state, id) => state.byChallenge[id] || { data: [], loading: false, error: null };

export default function scoresReducer(state = initialScoresState, action) {
  switch (action.type) {
    case ActionTypes.FETCH_SCORES_STARTED: {
      const { challengeId } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { ...entryOf(state, challengeId), loading: true, error: null } } };
    }
    case ActionTypes.FETCH_SCORES_SUCCESS: {
      const { challengeId, data } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { data, loading: false, error: null } } };
    }
    case ActionTypes.FETCH_SCORES_FAILURE: {
      const { challengeId, error } = action.payload;
      return { ...state, byChallenge: { ...state.byChallenge, [challengeId]: { ...entryOf(state, challengeId), loading: false, error } } };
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
