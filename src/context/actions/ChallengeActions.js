import ActionTypes from '../ActionTypes';
import { ensureSession } from '../../services/authService';
import * as api from '../../services/firebaseApi';

export const fetchChallengesStarted = () => ({ type: ActionTypes.FETCH_CHALLENGES_STARTED });
export const fetchChallengesSuccess = (items) => ({ type: ActionTypes.FETCH_CHALLENGES_SUCCESS, payload: { data: items } });
export const fetchChallengesFailure = (error) => ({ type: ActionTypes.FETCH_CHALLENGES_FAILURE, payload: { error } });
export const saveChallengeStarted = () => ({ type: ActionTypes.SAVE_CHALLENGE_STARTED });
export const saveChallengeSuccess = (challenge) => ({ type: ActionTypes.SAVE_CHALLENGE_SUCCESS, payload: { data: challenge } });
export const saveChallengeFailure = (error) => ({ type: ActionTypes.SAVE_CHALLENGE_FAILURE, payload: { error } });
export const deleteChallengeStarted = () => ({ type: ActionTypes.DELETE_CHALLENGE_STARTED });
export const deleteChallengeSuccess = (id) => ({ type: ActionTypes.DELETE_CHALLENGE_SUCCESS, payload: { id } });
export const deleteChallengeFailure = (error) => ({ type: ActionTypes.DELETE_CHALLENGE_FAILURE, payload: { error } });

// READ
export async function loadChallenges(dispatch) {
  dispatch(fetchChallengesStarted());
  try {
    dispatch(fetchChallengesSuccess(await api.fetchChallenges()));
  } catch (e) {
    dispatch(fetchChallengesFailure(e.message));
  }
}

// CREATE (sem `existing`) ou UPDATE (com `existing`). Devolve true se correu bem.
export async function saveChallenge(dispatch, { existing, nome, genero, musicas, autorNome }) {
  dispatch(saveChallengeStarted());
  try {
    if (existing) {
      const changes = { nome, genero, musicas };
      await api.updateChallenge(existing.id, changes);
      dispatch(saveChallengeSuccess({ ...existing, ...changes, numMusicas: musicas.length }));
    } else {
      const { uid } = await ensureSession();
      dispatch(saveChallengeSuccess(await api.createChallenge({ nome, genero, autorId: uid, autorNome, musicas })));
    }
    return true;
  } catch (e) {
    dispatch(saveChallengeFailure(e.message));
    return false;
  }
}

// DELETE (as pontuações ficam na base de dados, sem efeito: só cada jogador pode apagar as suas)
export async function removeChallenge(dispatch, id) {
  dispatch(deleteChallengeStarted());
  try {
    await api.deleteChallenge(id);
    dispatch(deleteChallengeSuccess(id));
    return true;
  } catch (e) {
    dispatch(deleteChallengeFailure(e.message));
    return false;
  }
}
