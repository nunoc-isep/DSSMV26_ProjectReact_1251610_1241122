import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Chip } from './ChipRow';
import { colors, radius } from '../config/theme';
import { foldText } from '../utils/genres';

// Escolher um género numa lista grande: chips fixos + sugestões e uma caixa para pesquisar.
// options: todos os géneros | pinned: sempre visíveis (ex.: Mixed, Todos) | suggestions: mostrados sem pesquisar
export default function GenrePicker({ options, selected, onSelect, pinned = [], suggestions = [] }) {
  const [term, setTerm] = useState('');
  const query = foldText(term.trim());
  const searchable = options.length > suggestions.length;

  const matches = query ? options.filter((o) => foldText(o).includes(query)) : [];

  // Chips sempre visíveis; o género escolhido aparece mesmo que não esteja nas sugestões
  const base = [...pinned, ...suggestions.filter((s) => !pinned.includes(s))];
  const shown = selected && !base.includes(selected) ? [...pinned, selected, ...base.slice(pinned.length)] : base;

  const choose = (genre) => {
    onSelect(genre);
    setTerm('');
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {shown.map((g) => (
          <Chip key={g} label={g} selected={g === selected} onPress={() => choose(g)} />
        ))}
      </View>
      {searchable ? (
        <TextInput
          style={styles.input}
          value={term}
          onChangeText={setTerm}
          placeholder="Pesquisar género (ex.: fado, k-pop, jazz)"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Pesquisar género"
        />
      ) : null}
      {query ? (
        matches.length > 0 ? (
          <View style={styles.row}>
            {matches.slice(0, 16).map((g) => (
              <Chip key={g} label={g} selected={g === selected} onPress={() => choose(g)} />
            ))}
          </View>
        ) : (
          <Text style={styles.meta}>Nenhum género encontrado.</Text>
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  meta: { color: colors.muted, fontSize: 13 },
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
