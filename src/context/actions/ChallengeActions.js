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

// CREATE (sem `existing`) ou UPDATE (com `existing`).
// O resultado chega aos ecrãs pela store (saving / saveError), não pelo valor devolvido.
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
  } catch (e) {
    dispatch(saveChallengeFailure(e.message));
  }
}

// DELETE: apaga o desafio e as pontuações dele (o scoresReducer também as tira da store)
export async function removeChallenge(dispatch, id) {
  dispatch(deleteChallengeStarted());
  try {
    await api.deleteChallenge(id);
    dispatch(deleteChallengeSuccess(id));
  } catch (e) {
    dispatch(deleteChallengeFailure(e.message));
  }
}
