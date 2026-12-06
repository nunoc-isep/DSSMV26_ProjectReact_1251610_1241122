import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors } from '../config/theme';
import ChallengeListItem from './ChallengeListItem';

// Renderização condicional (T13): a carregar -> erro -> vazio -> lista
export default function ChallengeList({
  data,
  loading = false,
  error = null,
  emptyText = 'Ainda não há desafios.',
  showAuthor = false,
  onSelect,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return <ActivityIndicator size="large" color={colors.accent} style={styles.center} />;
  }
  if (error) {
    return <Text style={[styles.message, styles.error]}>Erro: {error}</Text>;
  }
  if (data.length === 0) {
    return <Text style={styles.message}>{emptyText}</Text>;
  }
  return (
    <View style={styles.list}>
      {data.map((challenge) => (
        <ChallengeListItem
          key={challenge.id}
          challenge={challenge}
          showAuthor={showAuthor}
          onPress={onSelect ? () => onSelect(challenge) : undefined}
          onEdit={onEdit ? () => onEdit(challenge) : undefined}
          onDelete={onDelete ? () => onDelete(challenge) : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10 },
  center: { marginTop: 32 },
  message: { color: colors.muted, fontSize: 15, textAlign: 'center', marginTop: 24 },
  error: { color: colors.danger },
});
