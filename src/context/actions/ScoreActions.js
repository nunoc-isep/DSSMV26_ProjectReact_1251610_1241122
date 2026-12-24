import ActionTypes from '../ActionTypes';
import { ensureSession } from '../../services/authService';
import * as api from '../../services/firebaseApi';

export const fetchScoresStarted = (challengeId) => ({ type: ActionTypes.FETCH_SCORES_STARTED, payload: { challengeId } });
export const fetchScoresSuccess = (challengeId, items) => ({ type: ActionTypes.FETCH_SCORES_SUCCESS, payload: { challengeId, data: items } });
export const fetchScoresFailure = (challengeId, error) => ({ type: ActionTypes.FETCH_SCORES_FAILURE, payload: { challengeId, error } });
export const fetchAllScoresStarted = () => ({ type: ActionTypes.FETCH_ALL_SCORES_STARTED });
export const fetchAllScoresSuccess = (data) => ({ type: ActionTypes.FETCH_ALL_SCORES_SUCCESS, payload: { data } });
export const fetchAllScoresFailure = (error) => ({ type: ActionTypes.FETCH_ALL_SCORES_FAILURE, payload: { error } });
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

// Junta as pontuações de todos os desafios (um pedido por desafio).
// O ranking por género é calculado a partir daqui, com o género de cada música acertada.
export async function loadAllScores(dispatch, challenges) {
  dispatch(fetchAllScoresStarted());
  try {
    const lists = await Promise.all(challenges.map((c) => api.fetchScores(c.id)));
    // Cada entrada fica a saber de que desafio é (para a poder tirar se o desafio for apagado)
    dispatch(fetchAllScoresSuccess(lists.flatMap((list, i) => list.map((entry) => ({ ...entry, challengeId: challenges[i].id })))));
  } catch (e) {
    dispatch(fetchAllScoresFailure(e.message));
  }
}

// Guarda o resultado como uma entrada nova e volta a ler o ranking.
// O resultado chega aos ecrãs pela store (saving / saveError), não pelo valor devolvido.
// acertosPorGenero: músicas acertadas neste jogo, por género da música (ex.: { Rock: 3, Metal: 2 })
export async function submitScore(dispatch, challengeId, { alcunha, pontos, acertos, acertosPorGenero }) {
  dispatch(saveScoreStarted());
  try {
    const { uid } = await ensureSession();
    await api.saveScore(challengeId, uid, { alcunha, pontos, acertos, acertosPorGenero });
    dispatch(saveScoreSuccess());
    loadScores(dispatch, challengeId);
  } catch (e) {
    dispatch(saveScoreFailure(e.message));
  }
}
