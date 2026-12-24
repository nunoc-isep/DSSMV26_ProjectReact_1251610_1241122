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

// Apaga o desafio e todas as pontuações dele num só pedido (atualização multi-caminho na raiz).
// É atómico: ou apaga os dois, ou nenhum. As regras deixam o autor do desafio apagar
// pontuacoes/{id} porque, durante o pedido, o desafio ainda existe (root = estado antes da escrita).
export async function deleteChallenge(id) {
  await request('PATCH', '', { body: { [`desafios/${id}`]: null, [`pontuacoes/${id}`]: null } }); // DELETE
}

// ---- Pontuações ----
export async function fetchScores(challengeId) {
  const data = await request('GET', `pontuacoes/${challengeId}`);
  if (!data) return [];
  // Cada jogo é uma entrada própria (chave gerada pelo Firebase).
  // O JSON não mantém a ordem: ordena-se aqui, da melhor para a pior.
  // Entradas antigas não têm o campo uid: nessas, a chave era o uid.
  return Object.entries(data)
    .map(([id, entry]) => ({ id, ...entry, uid: entry.uid || id }))
    .sort((a, b) => b.pontos - a.pontos);
}

// Guarda sempre uma entrada nova (POST): nada é substituído, todos os resultados ficam na tabela
export async function saveScore(challengeId, uid, entry) {
  const body = { uid, ...entry, data: Date.now() };
  const { name } = await request('POST', `pontuacoes/${challengeId}`, { body });
  return { id: name, ...body };
}
