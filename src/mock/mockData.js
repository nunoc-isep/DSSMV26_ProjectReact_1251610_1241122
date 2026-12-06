// Dados de exemplo para desenhar os ecrãs.
// Vão ser substituídos pelos dados reais (Firebase REST + iTunes) quando houver services/actions.

export const MY_UID = 'uid-demo';

export const GENEROS = ['Rock', 'Pop', 'Hip-hop', 'Anos 80'];

export const CHALLENGES = [
  { id: '1', nome: 'Desafio de exemplo 1', genero: 'Rock', autorId: 'outro-1', autorNome: 'Autor A', numMusicas: 10 },
  { id: '2', nome: 'Desafio de exemplo 2', genero: 'Pop', autorId: 'outro-2', autorNome: 'Autor B', numMusicas: 10 },
  { id: '3', nome: 'Desafio de exemplo 3', genero: 'Anos 80', autorId: 'outro-1', autorNome: 'Autor A', numMusicas: 8 },
  { id: '4', nome: 'O meu desafio 1', genero: 'Rock', autorId: MY_UID, autorNome: 'Tu', numMusicas: 10 },
  { id: '5', nome: 'O meu desafio 2', genero: 'Pop', autorId: MY_UID, autorNome: 'Tu', numMusicas: 6 },
  { id: '6', nome: 'O meu desafio 3', genero: 'Hip-hop', autorId: MY_UID, autorNome: 'Tu', numMusicas: 12 },
];

export const RANKING = [
  { uid: 'u1', alcunha: 'Alcunha 1', pontos: 9200 },
  { uid: 'u2', alcunha: 'Alcunha 2', pontos: 8100 },
  { uid: 'u3', alcunha: 'Alcunha 3', pontos: 7400 },
  { uid: 'u4', alcunha: 'Alcunha 4', pontos: 6600 },
  { uid: 'u5', alcunha: 'Alcunha 5', pontos: 5900 },
  { uid: MY_UID, alcunha: 'Tu', pontos: 5100 },
];

export const SEARCH_RESULTS = [
  { itunesId: 'a1', titulo: 'Título da música A', artista: 'Artista A' },
  { itunesId: 'a2', titulo: 'Título da música B', artista: 'Artista B' },
  { itunesId: 'a3', titulo: 'Título da música C', artista: 'Artista C' },
];

export const CHALLENGE_SONGS = [
  { itunesId: 's1', titulo: 'Título da música 1', artista: 'Artista 1' },
  { itunesId: 's2', titulo: 'Título da música 2', artista: 'Artista 2' },
  { itunesId: 's3', titulo: 'Título da música 3', artista: 'Artista 3' },
];

// 10 rondas, cada uma com 4 opções (1 certa)
export const QUESTIONS = Array.from({ length: 10 }, (_, i) => ({
  id: String(i),
  options: [0, 1, 2, 3].map((n) => `Música ${i * 4 + n + 1} · Artista`),
  correct: (i * 3) % 4,
}));
