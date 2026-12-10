import { useEffect } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import Screen from '../components/Screen';
import RankingList from '../components/RankingList';
import { colors } from '../config/theme';
import useApp from '../hooks/useApp';
import { loadScores } from '../context/actions/ScoreActions';

// Ecrã 5 · Ranking do desafio (top 10)
export default function RankingScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const { state, dispatch } = useApp();
  const challenge = state.challenges.data.find((c) => c.id === challengeId);
  const scores = state.scores.byChallenge[challengeId];

  useEffect(() => {
    navigation.setOptions({ title: challenge ? `Ranking · ${challenge.nome}` : 'Ranking' });
  }, [navigation, challenge]);

  useEffect(() => {
    loadScores(dispatch, challengeId);
  }, [dispatch, challengeId]);

  return (
    <Screen refreshing={Boolean(scores?.loading && scores.data.length)} onRefresh={() => loadScores(dispatch, challengeId)}>
      {scores?.loading && scores.data.length === 0 ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : scores?.error ? (
        <Text style={{ color: colors.danger, textAlign: 'center' }}>Erro: {scores.error}</Text>
      ) : (
        <RankingList data={scores?.data || []} myUid={state.auth.uid} />
      )}
    </Screen>
  );
}
