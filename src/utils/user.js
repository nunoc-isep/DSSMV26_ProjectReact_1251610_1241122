// Nome a mostrar do jogador: a alcunha, ou "Jogador xxxx" com o fim do uid
export function displayName(auth) {
  if (auth.alcunha) return auth.alcunha;
  return auth.uid ? `Jogador ${auth.uid.slice(-4)}` : 'Anónimo';
}
