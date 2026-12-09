import { getIdToken } from './authService';

// CRUD sobre a Realtime Database via REST (sem SDK). O token vai em ?auth=
const DB_URL = (process.env.EXPO_PUBLIC_FIREBASE_DB_URL || '').replace(/\/$/, '');

async function request(method, path, { query = {}, body } = {}) {
  const token = await getIdToken();
  const params = Object.entries({ ...query, auth: token })
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  const res = await fetch(`${DB_URL}/${path}.json?${params}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const reason = typeof data?.error === 'string' ? data.error : `Erro ${res.status}`;
    throw new Error(reason);
  }
  return data;
}

// O Realtime Database devolve arrays como objetos com chaves numéricas
const toArray = (value) => (Array.isArray(value) ? value.filter(Boolean) : value ? Object.values(value) : []);

function normalizeChallenge(id, raw) {
  const musicas = toArray(raw.musicas);
  return {
    id,
    nome: raw.nome,
    genero: raw.genero,
    autorId: raw.autorId,
    autorNome: raw.autorNome || 'Anónimo',
    criadoEm: raw.criadoEm || 0,
    musicas,
    numMusicas: musicas.length,
  };
}

// ---- Desafios ----
export async function fetchChallenges() {
  const data = await request('GET', 'desafios'); // READ
  if (!data) return [];
  return Object.entries(data)
    .map(([id, raw]) => normalizeChallenge(id, raw))
    .sort((a, b) => b.criadoEm - a.criadoEm);
}

export async function createChallenge({ nome, genero, autorId, autorNome, musicas }) {
  const body = { nome, genero, autorId, autorNome, musicas, criadoEm: Date.now() };
  const { name } = await request('POST', 'desafios', { body }); // CREATE
  return normalizeChallenge(name, body);
}

export async function updateChallenge(id, changes) {
  await request('PATCH', `desafios/${id}`, { body: changes }); // UPDATE
}

export async function deleteChallenge(id) {
  await request('DELETE', `desafios/${id}`); // DELETE
}

// ---- Pontuações ----
export async function fetchScores(challengeId) {
  const data = await request('GET', `pontuacoes/${challengeId}`, {
    query: { orderBy: '"pontos"', limitToLast: 10 },
  });
  if (!data) return [];
  // O JSON não mantém a ordem: ordena-se aqui, do melhor para o pior
  return Object.entries(data)
    .map(([uid, entry]) => ({ uid, ...entry }))
    .sort((a, b) => b.pontos - a.pontos);
}

// Só substitui a pontuação do jogador se for melhor do que a que já existe
export async function saveBestScore(challengeId, uid, entry) {
  const path = `pontuacoes/${challengeId}/${uid}`;
  const current = await request('GET', path);
  if (current && current.pontos >= entry.pontos) return current;
  const next = { ...entry, data: Date.now() };
  await request('PUT', path, { body: next });
  return next;
}

export async function deleteOwnScore(challengeId, uid) {
  await request('DELETE', `pontuacoes/${challengeId}/${uid}`);
}
