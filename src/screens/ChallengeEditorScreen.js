import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import ChipRow from '../components/ChipRow';
import SongList from '../components/SongList';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import useApp from '../hooks/useApp';
import { saveChallenge, removeChallenge } from '../context/actions/ChallengeActions';
import { searchSongs } from '../services/itunesApi';
import { MIN_SONGS } from '../utils/questions';
import { displayName } from '../utils/user';

const EDITOR_GENEROS = ['Rock', 'Pop', 'Hip-hop', 'Outro'];

// Ecrã 7 · Editor de desafio (criar / editar / apagar)
export default function ChallengeEditorScreen({ navigation, route }) {
  const challengeId = route.params?.challengeId;
  const { state, dispatch } = useApp();
  const existing = state.challenges.data.find((c) => c.id === challengeId);
  const editing = Boolean(existing);
  const { saving, saveError } = state.challenges;

  const [nome, setNome] = useState(existing ? existing.nome : '');
  const [genero, setGenero] = useState(existing ? existing.genero : EDITOR_GENEROS[0]);
  const [songs, setSongs] = useState(existing ? existing.musicas : []);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);

  useEffect(() => {
    navigation.setOptions({ title: editing ? 'Editar desafio' : 'Novo desafio' });
  }, [navigation, editing]);

  // Pesquisa no iTunes (500 ms depois de parar de escrever)
  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setResults([]);
      setSearchError(null);
      return undefined;
    }
    let cancelled = false;
    const id = setTimeout(async () => {
      setSearching(true);
      try {
        const found = await searchSongs(term);
        if (!cancelled) {
          setResults(found);
          setSearchError(null);
        }
      } catch (e) {
        if (!cancelled) setSearchError(e.message);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 500);
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [query]);

  const visibleResults = results.filter((s) => !songs.some((x) => x.itunesId === s.itunesId)).slice(0, 8);
  const addSong = (song) => setSongs((list) => [...list, { itunesId: song.itunesId, titulo: song.titulo, artista: song.artista }]);
  const canSave = nome.trim().length > 0 && songs.length >= MIN_SONGS && !saving;

  const handleSave = async () => {
    const ok = await saveChallenge(dispatch, {
      existing,
      nome: nome.trim(),
      genero,
      musicas: songs,
      autorNome: displayName(state.auth),
    });
    if (ok) navigation.goBack();
  };

  const confirmDelete = () =>
    Alert.alert('Apagar desafio', `Queres apagar "${existing.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          if (await removeChallenge(dispatch, existing.id)) navigation.popToTop();
        },
      },
    ]);

  const searchHint =
    query.trim().length < 2 ? 'Escreve pelo menos 2 letras para pesquisar.' : 'Sem resultados com excerto.';

  return (
    <Screen>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome do desafio"
        placeholderTextColor={colors.muted}
        maxLength={40}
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
      {searching ? <ActivityIndicator color={colors.accent} /> : null}
      {searchError ? <Text style={styles.error}>Erro: {searchError}</Text> : null}
      {!searching && !searchError ? (
        <SongList data={visibleResults} actionLabel="+" onAction={addSong} emptyText={searchHint} />
      ) : null}
      <SectionLabel>{`Músicas do desafio (${songs.length}) · mínimo ${MIN_SONGS}`}</SectionLabel>
      <SongList
        data={songs}
        actionLabel="Remover"
        onAction={(song) => setSongs((list) => list.filter((s) => s.itunesId !== song.itunesId))}
        emptyText="Ainda não adicionaste músicas."
      />
      {saveError ? <Text style={styles.error}>Erro: {saveError}</Text> : null}
      <Button title={saving ? 'A guardar…' : 'Guardar desafio'} disabled={!canSave} onPress={handleSave} />
      {editing ? <Button variant="outline" title="Apagar desafio" disabled={saving} onPress={confirmDelete} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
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
