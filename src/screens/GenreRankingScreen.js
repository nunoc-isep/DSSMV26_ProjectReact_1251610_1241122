import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Screen from '../components/Screen';
import GenrePicker from '../components/GenrePicker';
import RankingList from '../components/RankingList';
import { colors } from '../config/theme';
import useApp from '../hooks/useApp';
import { loadAllScores } from '../context/actions/ScoreActions';
import { hitsByAlias, hitsByGenre } from '../utils/rankings';

const ALL = 'Todos';
const formatHits = (entry) => `${entry.acertos} ${entry.acertos === 1 ? 'acerto' : 'acertos'}`;

// Ranking por género · músicas acertadas por apelido.
// O género é o de cada música acertada (vem do iTunes), não o do desafio onde foi jogada.
export default function GenreRankingScreen() {
  const { state, dispatch } = useApp();
  const challenges = state.challenges.data;
  const { data: entries, loading, error } = state.scores.all;
  const [selected, setSelected] = useState(ALL);

  const byGenre = useMemo(() => hitsByGenre(entries), [entries]);
  const totals = useMemo(() => hitsByAlias(entries), [entries]);
  // Géneros com acertos, os mais acertados primeiro
  const generos = useMemo(() => {
    const total = (g) => byGenre[g].reduce((sum, e) => sum + e.acertos, 0);
    return Object.keys(byGenre).sort((a, b) => total(b) - total(a) || a.localeCompare(b));
  }, [byGenre]);
  const current = selected === ALL || !byGenre[selected] ? ALL : selected;
  const ranking = current === ALL ? totals : byGenre[current];

  // Atualiza sempre que o ecrã fica visível
  const reload = useCallback(() => {
    loadAllScores(dispatch, challenges);
  }, [dispatch, challenges]);
  useFocusEffect(reload);

  if (challenges.length === 0) {
    return (
      <Screen>
        <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 24 }}>Ainda não há desafios.</Text>
      </Screen>
    );
  }

  return (
    <Screen refreshing={loading && entries.length > 0} onRefresh={reload}>
      <GenrePicker options={generos} selected={current} onSelect={setSelected} pinned={[ALL]} suggestions={generos.slice(0, 8)} />
      <Text style={{ color: colors.muted, fontSize: 13 }}>
        {current === ALL
          ? 'Músicas acertadas por apelido, de todos os géneros.'
          : `Músicas de ${current} acertadas por apelido, em qualquer desafio. Conta o género da música.`}
      </Text>
      {loading && entries.length === 0 ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : error ? (
        <Text style={{ color: colors.danger, textAlign: 'center' }}>Erro: {error}</Text>
      ) : (
        <RankingList data={ranking} myUid={state.auth.uid} format={formatHits} emptyText="Ainda ninguém acertou músicas." />
      )}
    </Screen>
  );
}
