import ActionTypes from '../ActionTypes';
import { searchSongs } from '../../services/itunesApi';

export const searchSongsStarted = (term) => ({ type: ActionTypes.SEARCH_SONGS_STARTED, payload: { term } });
export const searchSongsSuccess = (term, items) => ({ type: ActionTypes.SEARCH_SONGS_SUCCESS, payload: { term, data: items } });
export const searchSongsFailure = (term, error) => ({ type: ActionTypes.SEARCH_SONGS_FAILURE, payload: { term, error } });
export const clearSearch = () => ({ type: ActionTypes.SEARCH_SONGS_CLEAR });

// READ (iTunes): pesquisa músicas com excerto e guarda o resultado na store
export async function searchSongsAction(dispatch, term) {
    dispatch(searchSongsStarted(term));
    try {
        dispatch(searchSongsSuccess(term, await searchSongs(term)));
    } catch (e) {
        dispatch(searchSongsFailure(term, e.message));
    }
}
