import ActionTypes from '../ActionTypes';
import { ensureSession } from '../../services/authService';
import * as api from '../../services/firebaseApi';

export const fetchScoresStarted = (challengeId) => ({ type: ActionTypes.FETCH_SCORES_STARTED, payload: { challengeId } });
export const fetchScoresSuccess = (challengeId, items) => ({ type: ActionTypes.FETCH_SCORES_SUCCESS, payload: { challengeId, data: items } });
export const fetchScoresFailure = (challengeId, error) => ({ type: ActionTypes.FETCH_SCORES_FAILURE, payload: { challengeId, error } });
export const saveScoreStarted = () => ({ type: ActionTypes.SAVE_SCORE_STARTED });
export const saveScoreSuccess = () => ({ type: ActionTypes.SAVE_SCORE_SUCCESS });
export const saveScoreFailure = (error) => ({ type: ActionTypes.SAVE_SCORE_FAILURE, payload: { error } });

export async function loadScores(dispatch, challengeId) {
  dispatch(fetchScoresStarted(challengeId));
  try {
    dispatch(fetchScoresSuccess(challengeId, await api.fetchScores(challengeId)));
  } catch (e) {
    dispatch(fetchScoresFailure(challengeId, e.message));
  }
}

// Guarda a melhor pontuação do jogador e volta a ler o ranking. Devolve true se correu bem.
export async function submitScore(dispatch, challengeId, { alcunha, pontos, acertos }) {
  dispatch(saveScoreStarted());
  try {
    const { uid } = await ensureSession();
    await api.saveBestScore(challengeId, uid, { alcunha, pontos, acertos });
    dispatch(saveScoreSuccess());
    loadScores(dispatch, challengeId);
    return true;
  } catch (e) {
    dispatch(saveScoreFailure(e.message));
    return false;
  }
}
