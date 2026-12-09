import { useState } from 'react';
import Screen from '../components/Screen';
import ChipRow from '../components/ChipRow';
import ChallengeList from '../components/ChallengeList';
import useApp from '../hooks/useApp';
import { loadChallenges } from '../context/actions/ChallengeActions';

// Ecrã 1 · Explorar desafios (tab)
export default function HomeScreen({ navigation }) {
  const { state, dispatch } = useApp();
  const { data: challenges, loading, error } = state.challenges;
  const [genero, setGenero] = useState('Todos');

  const generos = ['Todos', ...Array.from(new Set(challenges.map((c) => c.genero)))];
  const data = genero === 'Todos' ? challenges : challenges.filter((c) => c.genero === genero);

  return (
    <Screen refreshing={loading && challenges.length > 0} onRefresh={() => loadChallenges(dispatch)}>
      <ChipRow options={generos} selected={genero} onSelect={setGenero} />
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
