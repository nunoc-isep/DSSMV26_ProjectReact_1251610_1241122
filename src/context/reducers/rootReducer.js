import authReducer, { initialAuthState } from './authReducer';
import challengesReducer, { initialChallengesState } from './challengesReducer';
import scoresReducer, { initialScoresState } from './scoresReducer';
import gameReducer, { initialGameState } from './gameReducer';
import searchReducer, { initialSearchState } from "./searchReducer";

// A "store" do Flux: um único estado global, composto pelos reducers de cada área
export const initialState = {
  auth: initialAuthState,
  challenges: initialChallengesState,
  scores: initialScoresState,
  game: initialGameState,
  search: initialSearchState,
};

export default function rootReducer(state, action) {
  return {
    auth: authReducer(state.auth, action),
    challenges: challengesReducer(state.challenges, action),
    scores: scoresReducer(state.scores, action),
    game: gameReducer(state.game, action),
    search: searchReducer(state.search, action),
  };
}
