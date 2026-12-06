import { StyleSheet, View } from 'react-native';
import { colors } from '../config/theme';

const HEIGHTS = [16, 40, 56, 28, 48, 24, 60, 32, 44, 12];

// Onda sonora decorativa (a animar mais tarde, enquanto o excerto toca)
export default function Waveform() {
  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="Onda sonora">
      {HEIGHTS.map((h, i) => (
        <View key={i} style={[styles.bar, { height: h }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 64 },
  bar: { width: 10, borderRadius: 5, backgroundColor: colors.accent },
});
