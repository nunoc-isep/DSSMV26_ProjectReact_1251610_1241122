import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../config/theme';

// Barra de tempo + segundos restantes
export default function Timer({ secondsLeft, totalSeconds }) {
  const percent = Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100));
  return (
    <View>
      <View style={styles.track} accessibilityRole="progressbar" accessibilityLabel="Tempo restante">
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
      <Text style={styles.label}>{Math.max(0, Math.ceil(secondsLeft))} s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 12, borderRadius: 6, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.primary },
  label: { color: colors.muted, fontSize: 13, textAlign: 'right', marginTop: 4 },
});
