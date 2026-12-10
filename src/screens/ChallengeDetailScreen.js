import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import RankingList from '../components/RankingList';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import useApp from '../hooks/useApp';
import { loadScores } from '../context/actions/ScoreActions';
import { resetGame } from '../context/actions/GameActions';
import { MIN_SONGS } from '../utils/questions';

// Ecrã 2 · Detalhe do desafio
export default function ChallengeDetailScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const { state, dispatch } = useApp();
  const challenge = state.challenges.data.find((c) => c.id === challengeId);
  const scores = state.scores.byChallenge[challengeId];

  useEffect(() => {
    if (challenge) navigation.setOptions({ title: challenge.nome });
  }, [navigation, challenge]);

  useEffect(() => {
    loadScores(dispatch, challengeId);
  }, [dispatch, challengeId]);

  if (!challenge) {
    return (
      <Screen>
        <Text style={styles.meta}>Desafio não encontrado.</Text>
      </Screen>
    );
  }

  const canPlay = challenge.numMusicas >= MIN_SONGS;

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.title}>{challenge.genero}</Text>
        <Text style={styles.meta}>
          {challenge.numMusicas} músicas · criado por {challenge.autorNome}
        </Text>
      </View>
      <SectionLabel>Top 3</SectionLabel>
      {scores?.loading && scores.data.length === 0 ? (
        <ActivityIndicator color={colors.accent} />
      ) : scores?.error ? (
        <Text style={[styles.meta, { color: colors.danger }]}>Erro: {scores.error}</Text>
      ) : (
        <RankingList data={(scores?.data || []).slice(0, 3)} myUid={state.auth.uid} />
      )}
      <Button
        title="Jogar"
        disabled={!canPlay}
        onPress={() => {
          dispatch(resetGame());
          navigation.navigate('Game', { challengeId });
        }}
      />
      {!canPlay ? <Text style={styles.meta}>Precisa de pelo menos {MIN_SONGS} músicas para poder jogar.</Text> : null}
      <Button variant="outline" title="Ver ranking completo" onPress={() => navigation.navigate('Ranking', { challengeId })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, padding: 14, gap: 2 },
  title: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 13 },
});
