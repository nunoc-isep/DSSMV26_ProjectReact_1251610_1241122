import ActionTypes from '../ActionTypes';

// Estado { data, loading, error } como no exemplo "Flux with Networking" (T13),
// mais saving/saveError para criar, editar e apagar.
export const initialChallengesState = { data: [], loading: false, error: null, saving: false, saveError: null };

export default function challengesReducer(state = initialChallengesState, action) {
  switch (action.type) {
    case ActionTypes.FETCH_CHALLENGES_STARTED:
      return { ...state, loading: true, error: null };
    case ActionTypes.FETCH_CHALLENGES_SUCCESS:
      return { ...state, loading: false, error: null, data: action.payload.data };
    case ActionTypes.FETCH_CHALLENGES_FAILURE:
      return { ...state, loading: false, error: action.payload.error };

    case ActionTypes.SAVE_CHALLENGE_STARTED:
    case ActionTypes.DELETE_CHALLENGE_STARTED:
      return { ...state, saving: true, saveError: null };
    case ActionTypes.SAVE_CHALLENGE_SUCCESS: {
      const challenge = action.payload.data;
      const exists = state.data.some((c) => c.id === challenge.id);
      return {
        ...state,
        saving: false,
        data: exists ? state.data.map((c) => (c.id === challenge.id ? challenge : c)) : [challenge, ...state.data],
      };
    }
    case ActionTypes.DELETE_CHALLENGE_SUCCESS:
      return { ...state, saving: false, data: state.data.filter((c) => c.id !== action.payload.id) };
    case ActionTypes.SAVE_CHALLENGE_FAILURE:
    case ActionTypes.DELETE_CHALLENGE_FAILURE:
      return { ...state, saving: false, saveError: action.payload.error };
    default:
      return state;
  }
}
