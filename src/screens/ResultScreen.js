import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import useApp from '../hooks/useApp';
import { setAlias } from '../context/actions/AuthActions';
import { resetGame } from '../context/actions/GameActions';
import { submitScore } from '../context/actions/ScoreActions';
import { difficultyLabel } from '../utils/difficulty';

// Ecrã 4 · Resultado
export default function ResultScreen({ navigation, route }) {
  const { challengeId } = route.params;
  const { state, dispatch } = useApp();
  const { points, hits, genreHits, questions, difficulty } = state.game;
  const { saving, saveError } = state.scores;
  const [alcunha, setAlcunha] = useState(state.auth.alcunha);
  // submitted: este ecrã já pediu para guardar. O resultado vem da store:
  // guardado = pediu, já não está a guardar e não houve erro.
  const [submitted, setSubmitted] = useState(false);
  const saved = submitted && !saving && !saveError;

  const handleSave = () => {
    const name = alcunha.trim();
    setSubmitted(true);
    dispatch(setAlias(name));
    submitScore(dispatch, challengeId, { alcunha: name, pontos: points, acertos: hits, acertosPorGenero: genreHits });
  };

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.meta}>A tua pontuação</Text>
        <Text style={styles.big}>{points}</Text>
        <Text style={styles.meta}>
          {hits}/{questions.length} acertos · modo {difficultyLabel(difficulty)}
        </Text>
      </View>
      <SectionLabel>A tua alcunha no ranking</SectionLabel>
      <TextInput
        style={styles.input}
        value={alcunha}
        onChangeText={setAlcunha}
        placeholder="Alcunha"
        placeholderTextColor={colors.muted}
        editable={!saved && !saving}
        maxLength={20}
        accessibilityLabel="Alcunha"
      />
      {saveError ? <Text style={styles.error}>Erro: {saveError}</Text> : null}
      <Button
        title={saved ? 'Pontuação guardada' : saving ? 'A guardar…' : 'Guardar pontuação'}
        disabled={saved || saving || alcunha.trim().length === 0}
        onPress={handleSave}
      />
      <Button
        variant="outline"
        title="Jogar outra vez"
        onPress={() => {
          dispatch(resetGame());
          navigation.replace('Game', { challengeId });
        }}
      />
      <Button variant="outline" title="Ver ranking" onPress={() => navigation.navigate('Ranking', { challengeId })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  meta: { color: colors.muted, fontSize: 13 },
  big: { color: colors.text, fontSize: 44, fontWeight: '800', marginVertical: 8 },
  error: { color: colors.danger, fontSize: 14 },
  input: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    color: colors.text,
    paddingHorizontal: 12,
    fontSize: 16,
  },
});
