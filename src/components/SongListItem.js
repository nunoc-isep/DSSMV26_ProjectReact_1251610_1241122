import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../config/theme';
import Button from './Button';

export default function SongListItem({ song, actionLabel, onAction }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>{song.titulo}</Text>
        <Text style={styles.meta}>{song.genero ? `${song.artista} · ${song.genero}` : song.artista}</Text>
      </View>
      <Button small variant="outline" title={actionLabel} onPress={onAction} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 10,
    paddingLeft: 14,
  },
  info: { flex: 1, gap: 2 },
  title: { color: colors.text, fontSize: 15, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 13 },
});
