// Agregações dos rankings. Funções puras: recebem as entradas de pontuação e devolvem listas ordenadas.
// Entrada: { id, uid, alcunha, pontos, acertos }
// O apelido (alcunha) identifica o jogador: "Rui" e "rui" contam como o mesmo.

const aliasOf = (entry) => (entry.alcunha || '').trim() || 'Anónimo';
const keyOf = (entry) => aliasOf(entry).toLowerCase();
const hitsOf = (entry) => Number(entry.acertos) || 0;

// Melhor resultado (pontos) de cada apelido, do melhor para o pior
export function bestByAlias(entries) {
  const map = new Map();
  entries.forEach((entry) => {
    const key = keyOf(entry);
    const current = map.get(key);
    if (!current) {
      map.set(key, { id: key, alcunha: aliasOf(entry), pontos: entry.pontos, acertos: hitsOf(entry), jogos: 1, uids: [entry.uid] });
      return;
    }
    current.jogos += 1;
    if (!current.uids.includes(entry.uid)) current.uids.push(entry.uid);
    if (entry.pontos > current.pontos) {
      current.pontos = entry.pontos;
      current.acertos = hitsOf(entry);
      current.alcunha = aliasOf(entry);
    }
  });
  return [...map.values()].sort((a, b) => b.pontos - a.pontos);
}

// Total de músicas acertadas por cada apelido (somando todos os jogos), do maior para o menor
export function hitsByAlias(entries) {
  const map = new Map();
  entries.forEach((entry) => {
    const key = keyOf(entry);
    const current = map.get(key);
    if (!current) {
      map.set(key, { id: key, alcunha: aliasOf(entry), acertos: hitsOf(entry), jogos: 1, uids: [entry.uid] });
      return;
    }
    current.acertos += hitsOf(entry);
    current.jogos += 1;
    if (!current.uids.includes(entry.uid)) current.uids.push(entry.uid);
  });
  return [...map.values()].sort((a, b) => b.acertos - a.acertos || a.jogos - b.jogos);
}

// Músicas acertadas por género, contando o género de cada MÚSICA (e não o do desafio).
// Devolve { [genero]: lista por apelido, do que acertou mais para o que acertou menos }.
// Jogos antigos, sem acertosPorGenero, não entram aqui (entram só no total de hitsByAlias).
export function hitsByGenre(entries) {
  const perGenre = {};
  entries.forEach((entry) => {
    Object.entries(entry.acertosPorGenero || {}).forEach(([genero, value]) => {
      const hits = Number(value) || 0;
      if (hits === 0) return;
      const map = perGenre[genero] || (perGenre[genero] = new Map());
      const key = keyOf(entry);
      const current = map.get(key);
      if (!current) {
        map.set(key, { id: key, alcunha: aliasOf(entry), acertos: hits, uids: [entry.uid] });
        return;
      }
      current.acertos += hits;
      if (!current.uids.includes(entry.uid)) current.uids.push(entry.uid);
    });
  });
  const result = {};
  Object.entries(perGenre).forEach(([genero, map]) => {
    result[genero] = [...map.values()].sort((a, b) => b.acertos - a.acertos || a.alcunha.localeCompare(b.alcunha));
  });
  return result;
}
