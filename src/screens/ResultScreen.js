import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';

// Ecrã 4 · Resultado
// TODO: guardar com PUT pontuacoes/<desafioId>/<uid>.json (Firebase REST)
export default function ResultScreen({ navigation, route }) {
  const { challengeId, points, hits, total } = route.params;
  const [alcunha, setAlcunha] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <Screen>
      <View style={styles.card}>
        <Text style={styles.meta}>A tua pontuação</Text>
        <Text style={styles.big}>{points}</Text>
        <Text style={styles.meta}>
          {hits}/{total} acertos
        </Text>
      </View>
      <SectionLabel>A tua alcunha no ranking</SectionLabel>
      <TextInput
        style={styles.input}
        value={alcunha}
        onChangeText={setAlcunha}
        placeholder="Alcunha"
        placeholderTextColor={colors.muted}
        editable={!saved}
        accessibilityLabel="Alcunha"
      />
      <Button
        title={saved ? 'Pontuação guardada' : 'Guardar pontuação'}
        disabled={saved || alcunha.trim().length === 0}
        onPress={() => setSaved(true)}
      />
      <Button variant="outline" title="Jogar outra vez" onPress={() => navigation.replace('Game', { challengeId })} />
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
