import { useContext } from 'react';
import AppContext from '../context/AppContext';

// Atalho para useContext(AppContext): devolve { state, dispatch }
export default function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp tem de ser usado dentro do AppProvider');
  return ctx;
}
