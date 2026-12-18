// Géneros usados na app. O iTunes devolve o género de cada música (primaryGenreName, ex.: "Hip-Hop/Rap",
// "Hard Rock", "Pop Latino"); aqui é convertido para uma lista própria. Para acrescentar um género:
// 1) põe o nome em GENRES  2) acrescenta uma regra em RULES (se o iTunes tiver um nome diferente).
// Nomes sem "/" nem "." porque vão para chaves do Firebase.
export const MIXED = 'Mixed'; // desafio com músicas de vários géneros

export const GENRES = [
  'Alternativa', 'Anime', 'Banda Sonora', 'Blues', 'Bossa Nova', 'Brasileira', 'Cantautor', 'Classic Rock',
  'Clássica', 'Country', 'Dance', 'Disco', 'Dubstep', 'Easy Listening', 'Eletrónica', 'Fado', 'Folk', 'Funk',
  'Gospel', 'Hard Rock', 'Hip-hop', 'House', 'Indie', 'Infantil', 'Instrumental', 'J-Pop', 'Jazz', 'K-Pop',
  'Latina', 'Metal', 'Mundo', 'Natal', 'New Age', 'Ópera', 'Outro', 'Pop', 'Progressivo', 'Punk', 'R&B',
  'Reggae', 'Reggaeton', 'Rock', 'Rock & Roll', 'Ska', 'Soul', 'Techno', 'Trance',
];

// Os que aparecem como sugestão quando ainda não se pesquisou nada
export const SUGGESTED_GENRES = ['Rock', 'Pop', 'Hip-hop', 'Metal', 'Eletrónica', 'Jazz', 'Fado', 'Latina'];

// A ordem conta: o primeiro padrão que servir ganha (do mais específico para o mais geral).
// Ex.: "Pop Latino" -> Latina, "Alternative Rock" -> Alternativa, "Hard Rock" -> Hard Rock, "Dancehall" -> Reggae
const RULES = [
  [/fado/, 'Fado'],
  [/k-?pop/, 'K-Pop'],
  [/j-?pop/, 'J-Pop'],
  [/anime/, 'Anime'],
  [/reggaeton/, 'Reggaeton'],
  [/bossa/, 'Bossa Nova'],
  [/brazil|brasil|samba|mpb|sertanejo|forr[oó]|pagode/, 'Brasileira'],
  [/latin|salsa|bachata|tejano|tex-mex|merengue|cumbia/, 'Latina'],
  [/metal/, 'Metal'],
  [/hard rock/, 'Hard Rock'],
  [/classic rock/, 'Classic Rock'],
  [/prog/, 'Progressivo'],
  [/punk|hardcore/, 'Punk'],
  [/rock.*roll|rockabilly/, 'Rock & Roll'],
  [/indie/, 'Indie'],
  [/alternativ/, 'Alternativa'],
  [/rock|grunge/, 'Rock'],
  [/hip.?hop|rap/, 'Hip-hop'],
  [/reggae|dancehall/, 'Reggae'],
  [/\bska\b/, 'Ska'],
  [/dubstep/, 'Dubstep'],
  [/trance/, 'Trance'],
  [/techno/, 'Techno'],
  [/house/, 'House'],
  [/disco/, 'Disco'],
  [/dance/, 'Dance'],
  [/electr|eletr|edm|drum|jungle/, 'Eletrónica'],
  [/r&b|rnb|rhythm/, 'R&B'],
  [/soul|motown/, 'Soul'],
  [/funk/, 'Funk'],
  [/gospel|christian|worship/, 'Gospel'],
  [/country|bluegrass|honky/, 'Country'],
  [/folk|americana|celtic/, 'Folk'],
  [/blues/, 'Blues'],
  [/jazz|swing|bebop/, 'Jazz'],
  [/opera|ópera/, 'Ópera'],
  [/classical|clássic|baroque|orchestr|symphon|chamber/, 'Clássica'],
  [/soundtrack|disney|musicals?|cast recording/, 'Banda Sonora'],
  [/children|kids|infantil/, 'Infantil'],
  [/holiday|christmas|natal/, 'Natal'],
  [/new age|ambient|meditat/, 'New Age'],
  [/easy listening|lounge/, 'Easy Listening'],
  [/instrumental/, 'Instrumental'],
  [/singer|songwriter|cantautor/, 'Cantautor'],
  [/world|mundo|afro|african/, 'Mundo'],
  [/pop/, 'Pop'],
];

export function normalizeGenre(name) {
  const text = String(name || '').toLowerCase();
  const rule = RULES.find(([pattern]) => pattern.test(text));
  return rule ? rule[1] : 'Outro';
}

// Para pesquisar géneros: ignora maiúsculas e acentos ("eletronica" encontra "Eletrónica")
export const foldText = (text) =>
  String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
