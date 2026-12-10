import ActionTypes from '../ActionTypes';

export const initialAuthState = { uid: null, alcunha: '', loading: false, error: null };

export default function authReducer(state = initialAuthState, action) {
  switch (action.type) {
    case ActionTypes.AUTH_STARTED:
      return { ...state, loading: true, error: null };
    case ActionTypes.AUTH_SUCCESS:
      return { ...state, loading: false, uid: action.payload.uid };
    case ActionTypes.AUTH_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case ActionTypes.SET_ALIAS:
      return { ...state, alcunha: action.payload.alcunha };
    default:
      return state;
  }
}
