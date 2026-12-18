import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../config/theme';

// valueText: texto à direita (por defeito, os pontos). Se a entrada tiver `jogos`, aparece por baixo do nome.
export default function RankingListItem({ position, entry, highlight = false, valueText }) {
  const jogos = entry.jogos;
  return (
    <View style={[styles.card, highlight && styles.highlight]}>
      <View style={styles.info}>
        <Text style={styles.name}>
          {position}. {entry.alcunha}
        </Text>
        {jogos !== undefined ? <Text style={styles.meta}>{jogos === 1 ? '1 jogo' : `${jogos} jogos`}</Text> : null}
      </View>
      <Text style={styles.value}>{valueText ?? `${entry.pontos} pts`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 14,
  },
  highlight: { borderColor: colors.accent, borderWidth: 2 },
  info: { flex: 1, gap: 2 },
  name: { color: colors.text, fontSize: 15 },
  meta: { color: colors.muted, fontSize: 13 },
  value: { color: colors.text, fontSize: 15, fontWeight: '700' },
});
