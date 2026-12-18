import { normalizeGenre } from '../utils/genres';

// iTunes Search API (só leitura, ~20 pedidos/min): por isso há cache em memória.
const BASE = 'https://itunes.apple.com';
const searchCache = new Map();
const songCache = new Map();

function toSong(r) {
  return {
    itunesId: String(r.trackId),
    titulo: r.trackName,
    artista: r.artistName,
    previewUrl: r.previewUrl,
    capa: r.artworkUrl100,
    genero: normalizeGenre(r.primaryGenreName),
  };
}

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Erro do iTunes (${res.status})`);
  return res.json();
}

// Pesquisa músicas; descarta as que não têm excerto (previewUrl)
export async function searchSongs(term) {
  const key = term.trim().toLowerCase();
  if (searchCache.has(key)) return searchCache.get(key);
  const data = await getJson(`${BASE}/search?term=${encodeURIComponent(key)}&entity=song&country=PT&limit=50`);
  const songs = (data.results || []).filter((r) => r.previewUrl).map(toSong);
  songs.forEach((s) => songCache.set(s.itunesId, s));
  searchCache.set(key, songs);
  return songs;
}

// Vai buscar várias músicas pelo id (para o jogo); só traz as que têm excerto
export async function lookupSongs(ids) {
  const missing = ids.filter((id) => !songCache.has(String(id)));
  if (missing.length > 0) {
    const data = await getJson(`${BASE}/lookup?id=${missing.join(',')}&country=PT`);
    (data.results || []).filter((r) => r.previewUrl).forEach((r) => songCache.set(String(r.trackId), toSong(r)));
  }
  return ids.map((id) => songCache.get(String(id))).filter(Boolean);
}
