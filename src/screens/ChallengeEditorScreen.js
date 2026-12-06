import { useEffect, useState } from 'react';
import { Alert, StyleSheet, TextInput } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import ChipRow from '../components/ChipRow';
import SongList from '../components/SongList';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import { CHALLENGES, CHALLENGE_SONGS, SEARCH_RESULTS } from '../mock/mockData';

const EDITOR_GENEROS = ['Rock', 'Pop', 'Hip-hop', 'Outro'];

// Ecrã 7 · Editor de desafio (criar / editar / apagar)
// TODO: pesquisa iTunes (só músicas com previewUrl); POST desafios.json, PATCH desafios/<id>.json
export default function ChallengeEditorScreen({ navigation, route }) {
  const challengeId = route.params?.challengeId;
  const existing = CHALLENGES.find((c) => c.id === challengeId);
  const editing = Boolean(existing);

  const [nome, setNome] = useState(existing ? existing.nome : '');
  const [genero, setGenero] = useState(existing ? existing.genero : EDITOR_GENEROS[0]);
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState(editing ? CHALLENGE_SONGS : []);

  useEffect(() => {
    navigation.setOptions({ title: editing ? 'Editar desafio' : 'Novo desafio' });
  }, [navigation, editing]);

  const results = query.trim().length >= 2 ? SEARCH_RESULTS.filter((s) => !songs.some((x) => x.itunesId === s.itunesId)) : [];

  const confirmDelete = () =>
    Alert.alert('Apagar desafio', `Queres apagar "${existing.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: () => navigation.goBack() },
    ]);

  return (
    <Screen>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome do desafio"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Nome do desafio"
      />
      <ChipRow options={EDITOR_GENEROS} selected={genero} onSelect={setGenero} />
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Pesquisar música no iTunes"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Pesquisar músicas"
      />
      <SongList
        data={results}
        actionLabel="+"
        onAction={(song) => setSongs((list) => [...list, song])}
        emptyText="Escreve pelo menos 2 letras para pesquisar."
      />
      <SectionLabel>{`Músicas do desafio (${songs.length})`}</SectionLabel>
      <SongList
        data={songs}
        actionLabel="Remover"
        onAction={(song) => setSongs((list) => list.filter((s) => s.itunesId !== song.itunesId))}
        emptyText="Ainda não adicionaste músicas."
      />
      <Button title="Guardar desafio" disabled={nome.trim().length === 0 || songs.length === 0} onPress={() => navigation.goBack()} />
      {editing ? <Button variant="outline" title="Apagar desafio" onPress={confirmDelete} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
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
