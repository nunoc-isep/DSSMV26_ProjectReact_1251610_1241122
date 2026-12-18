import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput } from 'react-native';
import Screen from '../components/Screen';
import SectionLabel from '../components/SectionLabel';
import GenrePicker from '../components/GenrePicker';
import SongList from '../components/SongList';
import Button from '../components/Button';
import { colors, radius } from '../config/theme';
import useApp from '../hooks/useApp';
import { saveChallenge, removeChallenge } from '../context/actions/ChallengeActions';
import { clearSearch, searchSongsAction } from '../context/actions/SongSearchActions';
import { MIN_SONGS } from '../utils/questions';
import { displayName } from '../utils/user';
import { GENRES, MIXED, SUGGESTED_GENRES } from '../utils/genres';

// Ecrã 7 · Editor de desafio (criar / editar / apagar)
export default function ChallengeEditorScreen({ navigation, route }) {
  const challengeId = route.params?.challengeId;
  const { state, dispatch } = useApp();
  const existing = state.challenges.data.find((c) => c.id === challengeId);
  const editing = Boolean(existing);
  const { saving, saveError } = state.challenges;

  const [nome, setNome] = useState(existing ? existing.nome : '');
  const [genero, setGenero] = useState(existing ? existing.genero : MIXED);
  const [songs, setSongs] = useState(existing ? existing.musicas : []);
  const [query, setQuery] = useState('');
  // Pedido feito por este ecrã: 'save' | 'delete' | null. A navegação reage ao resultado na store.
  const [pending, setPending] = useState(null);
  const { data: results, loading: searching, error: searchError } = state.search;

  useEffect(() => {
    navigation.setOptions({ title: editing ? 'Editar desafio' : 'Novo desafio' });
  }, [navigation, editing]);

  // Quando o pedido termina sem erro (saving = false e saveError = null), sai do editor:
  // depois de guardar volta ao ecrã anterior, depois de apagar volta ao início.
  useEffect(() => {
    if (!pending || saving || saveError) return;
    if (pending === 'save') navigation.goBack();
    else navigation.popToTop();
    setPending(null);
  }, [pending, saving, saveError, navigation]);

  // Pesquisa no iTunes (500 ms depois de parar de escrever).
  // O ecrã só decide QUANDO pesquisar; o pedido é feito pela action e o resultado vai para a store.
  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      dispatch(clearSearch());
      return undefined;
    }
    const id = setTimeout(() => searchSongsAction(dispatch, term), 500);
    return () => clearTimeout(id);
  }, [query, dispatch]);

  // Com um género escolhido só se podem adicionar músicas desse género; em Mixed, qualquer uma.
  // Músicas antigas, sem género guardado, não são tocadas.
  const matchesGenre = (song) => genero === MIXED || song.genero === genero;
  const notAdded = results.filter((s) => !songs.some((x) => x.itunesId === s.itunesId));
  const allowed = notAdded.filter(matchesGenre);
  const visibleResults = allowed.slice(0, 8);
  const hiddenCount = notAdded.length - allowed.length;
  const addSong = (song) =>
    setSongs((list) => [...list, { itunesId: song.itunesId, titulo: song.titulo, artista: song.artista, genero: song.genero }]);

  // Ao escolher um género, as músicas já adicionadas de outros géneros têm de sair
  const handleGenreChange = (novo) => {
    if (novo === MIXED) {
      setGenero(novo);
      return;
    }
    const wrong = songs.filter((s) => s.genero && s.genero !== novo);
    if (wrong.length === 0) {
      setGenero(novo);
      return;
    }
    Alert.alert('Mudar de género', `${wrong.length} música(s) não são de ${novo} e vão ser removidas.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Continuar',
        style: 'destructive',
        onPress: () => {
          setSongs((list) => list.filter((s) => !s.genero || s.genero === novo));
          setGenero(novo);
        },
      },
    ]);
  };
  const canSave = nome.trim().length > 0 && songs.length >= MIN_SONGS && !saving;

  const handleSave = () => {
    setPending('save');
    saveChallenge(dispatch, {
      existing,
      nome: nome.trim(),
      genero,
      musicas: songs,
      autorNome: displayName(state.auth),
    });
  };

  const confirmDelete = () =>
    Alert.alert('Apagar desafio', `Queres apagar "${existing.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: () => {
          setPending('delete');
          removeChallenge(dispatch, existing.id);
        },
      },
    ]);

  const searchHint =
    query.trim().length < 2
      ? 'Escreve pelo menos 2 letras para pesquisar.'
      : hiddenCount > 0
        ? `Nenhuma destas músicas é de ${genero}. Tenta outra pesquisa ou escolhe Mixed.`
        : 'Sem resultados com excerto.';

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
      <SectionLabel>Género do desafio</SectionLabel>
      <GenrePicker options={GENRES} selected={genero} onSelect={handleGenreChange} pinned={[MIXED]} suggestions={SUGGESTED_GENRES} />
      <Text style={styles.hint}>
        {genero === MIXED ? 'Mixed: podes adicionar músicas de qualquer género.' : `Só podes adicionar músicas de ${genero}.`}
      </Text>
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
      {!searching && !searchError && visibleResults.length > 0 && hiddenCount > 0 ? (
        <Text style={styles.hint}>{hiddenCount} resultado(s) escondido(s) por não serem de {genero}.</Text>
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
  hint: { color: colors.muted, fontSize: 13 },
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
