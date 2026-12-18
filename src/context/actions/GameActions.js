import ActionTypes from '../ActionTypes';
import { lookupSongs } from '../../services/itunesApi';
import { MIN_SONGS, buildQuestions } from '../../utils/questions';

export const gameLoadStarted = (challengeId) => ({ type: ActionTypes.GAME_LOAD_STARTED, payload: { challengeId } });
export const gameLoadSuccess = (questions) => ({ type: ActionTypes.GAME_LOAD_SUCCESS, payload: { questions } });
export const gameLoadFailure = (error) => ({ type: ActionTypes.GAME_LOAD_FAILURE, payload: { error } });
export const answerQuestion = (index, secondsLeft) => ({ type: ActionTypes.GAME_ANSWER, payload: { index, secondsLeft } });
export const nextRound = () => ({ type: ActionTypes.GAME_NEXT });
export const resetGame = () => ({ type: ActionTypes.GAME_RESET });
// difficulty: 'facil' | 'medio' | 'dificil' (ver utils/difficulty.js)
export const setDifficulty = (difficulty) => ({ type: ActionTypes.GAME_SET_DIFFICULTY, payload: { difficulty } });

// Vai buscar os excertos ao iTunes e monta as perguntas
export async function loadGame(dispatch, challenge) {
  dispatch(gameLoadStarted(challenge.id));
  try {
    const songs = await lookupSongs(challenge.musicas.map((m) => m.itunesId));
    if (songs.length < MIN_SONGS) {
      throw new Error(`Este desafio tem menos de ${MIN_SONGS} músicas com excerto disponível.`);
    }
    dispatch(gameLoadSuccess(buildQuestions(songs)));
  } catch (e) {
    dispatch(gameLoadFailure(e.message));
  }
}
