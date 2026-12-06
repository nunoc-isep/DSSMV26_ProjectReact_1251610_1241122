import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../config/theme';
import Button from './Button';

export default function ChallengeListItem({ challenge, showAuthor = false, onPress, onEdit, onDelete }) {
  const meta = [challenge.genero, `${challenge.numMusicas} músicas`, showAuthor ? challenge.autorNome : null]
    .filter(Boolean)
    .join(' · ');
  const hasActions = onEdit || onDelete;

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.title}>{challenge.nome}</Text>
          <Text style={styles.meta}>{meta}</Text>
        </View>
        {onPress ? <Text style={styles.chevron}>›</Text> : null}
      </View>
      {hasActions ? (
        <View style={styles.actions}>
          <Button small variant="outline" title="Editar" onPress={onEdit} style={styles.action} />
          <Button small variant="outline" title="Apagar" onPress={onDelete} style={styles.action} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, padding: 14, gap: 10 },
  pressed: { backgroundColor: colors.surfaceAlt },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  info: { flex: 1, gap: 2 },
  title: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, fontSize: 13 },
  chevron: { color: colors.muted, fontSize: 24 },
  actions: { flexDirection: 'row', gap: 8 },
  action: { flex: 1 },
});
