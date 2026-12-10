import { useEffect, useMemo, useReducer } from 'react';
import AppContext from './AppContext';
import rootReducer, { initialState } from './reducers/rootReducer';
import { signIn } from './actions/AuthActions';
import { loadChallenges } from './actions/ChallengeActions';

// A "store" do Flux (T12): guarda o estado global e expõe o dispatch através do Context
export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);

  // Ao arrancar: login anónimo e primeira leitura dos desafios
  useEffect(() => {
    (async () => {
      await signIn(dispatch);
      loadChallenges(dispatch);
    })();
  }, []);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
