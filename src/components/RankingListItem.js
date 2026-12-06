import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../config/theme';

export default function RankingListItem({ position, entry, highlight = false }) {
  return (
    <View style={[styles.card, highlight && styles.highlight]}>
      <Text style={styles.name}>
        {position}. {entry.alcunha}
      </Text>
      <Text style={styles.points}>{entry.pontos} pts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 14,
  },
  highlight: { borderColor: colors.accent, borderWidth: 2 },
  name: { color: colors.text, fontSize: 15 },
  points: { color: colors.text, fontSize: 15, fontWeight: '700' },
});
