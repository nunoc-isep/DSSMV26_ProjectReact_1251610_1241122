import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import Screen from '../components/Screen';
import ChipRow from '../components/ChipRow';
import RankingList from '../components/RankingList';
import { colors } from '../config/theme';
import useApp from '../hooks/useApp';
import { loadScores } from '../context/actions/ScoreActions';
import { bestByAlias } from '../utils/rankings';

const VIEWS = ['Resultados', 'Por apelido'];

// Ecrã 5 · Ranking do desafio
// - Resultados: todos os jogos, do melhor para o pior, seja de que jogador for
// - Por apelido: o melhor resultado de cada apelido
export default function RankingScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const { state, dispatch } = useApp();
  const challenge = state.challenges.data.find((c) => c.id === challengeId);
  const scores = state.scores.byChallenge[challengeId];
  const [view, setView] = useState(VIEWS[0]);

  const entries = scores?.data;
  const byAlias = useMemo(() => bestByAlias(entries || []), [entries]);

  useEffect(() => {
    navigation.setOptions({ title: challenge ? `Ranking · ${challenge.nome}` : 'Ranking' });
  }, [navigation, challenge]);

  useEffect(() => {
    loadScores(dispatch, challengeId);
  }, [dispatch, challengeId]);

  const firstLoad = scores?.loading && (entries || []).length === 0;

  return (
    <Screen refreshing={Boolean(scores?.loading && (entries || []).length)} onRefresh={() => loadScores(dispatch, challengeId)}>
      <ChipRow options={VIEWS} selected={view} onSelect={setView} />
      {firstLoad ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : scores?.error ? (
        <Text style={{ color: colors.danger, textAlign: 'center' }}>Erro: {scores.error}</Text>
      ) : view === VIEWS[0] ? (
        <RankingList data={entries || []} myUid={state.auth.uid} />
      ) : (
        <>
          <Text style={{ color: colors.muted, fontSize: 13 }}>O melhor resultado de cada apelido.</Text>
          <RankingList data={byAlias} myUid={state.auth.uid} />
        </>
      )}
    </Screen>
  );
}
