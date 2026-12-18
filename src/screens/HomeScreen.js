import { useState } from 'react';
import Screen from '../components/Screen';
import GenrePicker from '../components/GenrePicker';
import ChallengeList from '../components/ChallengeList';
import useApp from '../hooks/useApp';
import { loadChallenges } from '../context/actions/ChallengeActions';

const ALL = 'Todos';

// Ecrã 1 · Explorar desafios (tab)
export default function HomeScreen({ navigation }) {
  const { state, dispatch } = useApp();
  const { data: challenges, loading, error } = state.challenges;
  const [chosen, setChosen] = useState(ALL);

  // Géneros que existem nos desafios, os mais usados primeiro
  const counts = {};
  challenges.forEach((c) => {
    counts[c.genero] = (counts[c.genero] || 0) + 1;
  });
  const generos = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  const genero = chosen === ALL || counts[chosen] ? chosen : ALL;
  const data = genero === ALL ? challenges : challenges.filter((c) => c.genero === genero);

  return (
    <Screen refreshing={loading && challenges.length > 0} onRefresh={() => loadChallenges(dispatch)}>
      <GenrePicker options={generos} selected={genero} onSelect={setChosen} pinned={[ALL]} suggestions={generos.slice(0, 8)} />
      <ChallengeList
        data={data}
        loading={loading && challenges.length === 0}
        error={error}
        showAuthor
        emptyText="Ainda não há desafios. Cria o primeiro em Meus desafios."
        onSelect={(challenge) => navigation.navigate('ChallengeDetail', { challengeId: challenge.id })}
      />
    </Screen>
  );
}
