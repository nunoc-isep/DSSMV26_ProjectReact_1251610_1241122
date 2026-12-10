import ActionTypes from '../ActionTypes';

// Estado da pesquisa de músicas no editor de desafios
export const initialSearchState = { term: '', data: [], loading: false, error: null };

export default function searchReducer(state = initialSearchState, action) {
    switch (action.type) {
        case ActionTypes.SEARCH_SONGS_STARTED:
            return { ...state, term: action.payload.term, loading: true, error: null };
        case ActionTypes.SEARCH_SONGS_SUCCESS:
            // Ignora respostas de pesquisas antigas (o utilizador já escreveu outra coisa)
            if (action.payload.term !== state.term) return state;
            return { ...state, loading: false, error: null, data: action.payload.data };
        case ActionTypes.SEARCH_SONGS_FAILURE:
            if (action.payload.term !== state.term) return state;
            return { ...state, loading: false, error: action.payload.error };
        case ActionTypes.SEARCH_SONGS_CLEAR:
            return initialSearchState;
        default:
            return state;
    }
}