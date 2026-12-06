import { useEffect } from 'react';
import Screen from '../components/Screen';
import RankingList from '../components/RankingList';
import { CHALLENGES, MY_UID, RANKING } from '../mock/mockData';

// Ecrã 5 · Ranking do desafio
export default function RankingScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const challenge = CHALLENGES.find((c) => c.id === challengeId);

  useEffect(() => {
    navigation.setOptions({ title: challenge ? `Ranking · ${challenge.nome}` : 'Ranking' });
  }, [navigation, challenge]);

  return (
    <Screen>
      <RankingList data={RANKING} myUid={MY_UID} />
    </Screen>
  );
}
