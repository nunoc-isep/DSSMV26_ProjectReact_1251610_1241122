import { Alert, Text } from 'react-native';
import Screen from '../components/Screen';
import ChallengeList from '../components/ChallengeList';
import useApp from '../hooks/useApp';
import { loadChallenges, removeChallenge } from '../context/actions/ChallengeActions';
import { colors } from '../config/theme';

// Ecrã 6 · Meus desafios (tab). O botão "+ Novo" está no cabeçalho (AppNavigator).
export default function ChallengeListScreen({ navigation }) {
  const { state, dispatch } = useApp();
  const { data: challenges, loading, error, saveError } = state.challenges;
  const mine = challenges.filter((c) => c.autorId === state.auth.uid);

  const confirmDelete = (challenge) => {
    Alert.alert('Apagar desafio', `Queres apagar "${challenge.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: () => removeChallenge(dispatch, challenge.id) },
    ]);
  };

  return (
    <Screen refreshing={loading && challenges.length > 0} onRefresh={() => loadChallenges(dispatch)}>
      {saveError ? <Text style={{ color: colors.danger }}>Erro: {saveError}</Text> : null}
      <ChallengeList
        data={mine}
        loading={loading && challenges.length === 0}
        error={error}
        emptyText="Ainda não criaste desafios. Toca em + Novo."
        onEdit={(challenge) => navigation.navigate('ChallengeEditor', { challengeId: challenge.id })}
        onDelete={confirmDelete}
      />
    </Screen>
  );
}
