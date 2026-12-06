import { useState } from 'react';
import { Alert } from 'react-native';
import Screen from '../components/Screen';
import ChallengeList from '../components/ChallengeList';
import { CHALLENGES, MY_UID } from '../mock/mockData';

// Ecrã 6 · Meus desafios (tab). O botão "+ Novo" está no cabeçalho (AppNavigator).
// TODO: ler com GET desafios.json (filtrar autorId = uid) e apagar com DELETE desafios/<id>.json
export default function ChallengeListScreen({ navigation }) {
  const [mine, setMine] = useState(CHALLENGES.filter((c) => c.autorId === MY_UID));

  const confirmDelete = (challenge) => {
    Alert.alert('Apagar desafio', `Queres apagar "${challenge.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: () => setMine((list) => list.filter((c) => c.id !== challenge.id)) },
    ]);
  };

  return (
    <Screen>
      <ChallengeList
        data={mine}
        emptyText="Ainda não criaste desafios. Toca em + Novo."
        onEdit={(challenge) => navigation.navigate('ChallengeEditor', { challengeId: challenge.id })}
        onDelete={confirmDelete}
      />
    </Screen>
  );
}
