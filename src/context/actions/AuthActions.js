import ActionTypes from '../ActionTypes';
import { ensureSession } from '../../services/authService';

export const authStarted = () => ({ type: ActionTypes.AUTH_STARTED });
export const authSuccess = (uid) => ({ type: ActionTypes.AUTH_SUCCESS, payload: { uid } });
export const authFailure = (error) => ({ type: ActionTypes.AUTH_FAILURE, payload: { error } });
export const setAlias = (alcunha) => ({ type: ActionTypes.SET_ALIAS, payload: { alcunha } });

// Garante que há sessão (login anónimo ou token guardado) e guarda o uid no estado
export async function signIn(dispatch) {
  dispatch(authStarted());
  try {
    const session = await ensureSession();
    dispatch(authSuccess(session.uid));
    return true;
  } catch (e) {
    dispatch(authFailure(e.message));
    return false;
  }
}
