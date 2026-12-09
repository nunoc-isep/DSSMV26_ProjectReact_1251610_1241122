import * as SecureStore from 'expo-secure-store';

// Firebase Auth via REST, com login anónimo. O token fica guardado no telemóvel.
const API_KEY = process.env.EXPO_PUBLIC_FIREBASE_API_KEY;
const STORAGE_KEY = 'tuneguess_session';

let session = null; // { idToken, refreshToken, uid, expiresAt }

async function saveSession(s) {
  session = s;
  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(s));
  return s;
}

async function loadSession() {
  if (session) return session;
  const raw = await SecureStore.getItemAsync(STORAGE_KEY);
  session = raw ? JSON.parse(raw) : null;
  return session;
}

function httpError(data, status) {
  const error = new Error(data?.error?.message || `Erro de autenticação (${status})`);
  error.status = status;
  return error;
}

// POST accounts:signUp -> devolve idToken, refreshToken, localId (uid) e expiresIn
export async function signInAnonymously() {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw httpError(data, res.status);
  return saveSession({
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    uid: data.localId,
    expiresAt: Date.now() + Number(data.expiresIn) * 1000,
  });
}

// POST securetoken: renova o idToken (válido ~1 h) com o refreshToken
async function refreshSession(current) {
  const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(current.refreshToken)}`,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw httpError(data, res.status);
  return saveSession({
    idToken: data.id_token,
    refreshToken: data.refresh_token,
    uid: data.user_id,
    expiresAt: Date.now() + Number(data.expires_in) * 1000,
  });
}

// Devolve sempre uma sessão válida: reutiliza, renova ou cria uma nova
export async function ensureSession() {
  let current = await loadSession();
  if (!current) return signInAnonymously();
  if (Date.now() > current.expiresAt - 60000) {
    try {
      current = await refreshSession(current);
    } catch (e) {
      // Só cria nova identidade se o Firebase recusou o refreshToken (e não por falha de rede)
      if (e.status === 400) return signInAnonymously();
      throw e;
    }
  }
  return current;
}

export async function getIdToken() {
  return (await ensureSession()).idToken;
}
