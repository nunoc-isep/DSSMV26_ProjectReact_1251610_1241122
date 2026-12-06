import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import RankingList from '../components/RankingList';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import { CHALLENGES, MY_UID, RANKING } from '../mock/mockData';

// Ecrã 2 · Detalhe do desafio
export default function ChallengeDetailScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const challenge = CHALLENGES.find((c) => c.id === challengeId);

  useEffect(() => {
    if (challenge) navigation.setOptions({ title: challenge.nome });
  }, [navigation, challenge]);

  if (!challenge) {
    return (
      <Screen>
        <Text style={styles.meta}>Desafio não encontrado.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.title}>{challenge.genero}</Text>
        <Text style={styles.meta}>
          {challenge.numMusicas} músicas · criado por {challenge.autorNome}
        </Text>
      </View>
      <SectionLabel>Top 3</SectionLabel>
      <RankingList data={RANKING.slice(0, 3)} myUid={MY_UID} />
      <Button title="Jogar" onPress={() => navigation.navigate('Game', { challengeId })} />
      <Button variant="outline" title="Ver ranking completo" onPress={() => navigation.navigate('Ranking', { challengeId })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, padding: 14, gap: 2 },
  title: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 13 },
});
