import { createContext } from 'react';

// Contexto partilhado: o AppProvider fornece { state, dispatch } e os ecrãs consomem
const AppContext = createContext(null);

export default AppContext;
