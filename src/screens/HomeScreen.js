import { useState } from 'react';
import Screen from '../components/Screen';
import ChipRow from '../components/ChipRow';
import ChallengeList from '../components/ChallengeList';
import { CHALLENGES, GENEROS } from '../mock/mockData';

// Ecrã 1 · Explorar desafios (tab)
export default function HomeScreen({ navigation }) {
  const [genero, setGenero] = useState('Todos');
  const data = genero === 'Todos' ? CHALLENGES : CHALLENGES.filter((c) => c.genero === genero);

  return (
    <Screen>
      <ChipRow options={['Todos', ...GENEROS]} selected={genero} onSelect={setGenero} />
      <ChallengeList
        data={data}
        showAuthor
        emptyText="Não há desafios deste género."
        onSelect={(challenge) => navigation.navigate('ChallengeDetail', { challengeId: challenge.id })}
      />
    </Screen>
  );
}
