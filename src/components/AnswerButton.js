import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../config/theme';

// state: 'idle' | 'correct' | 'wrong' | 'dimmed'
// A cor não é o único sinal: acrescenta-se ✓ ou ✗ ao texto
export default function AnswerButton({ label, state = 'idle', disabled = false, onPress }) {
  const mark = state === 'correct' ? '✓ ' : state === 'wrong' ? '✗ ' : '';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        state === 'correct' && styles.correct,
        state === 'wrong' && styles.wrong,
        state === 'dimmed' && styles.dimmed,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>
        {mark}
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  correct: { borderColor: colors.success, borderWidth: 2 },
  wrong: { borderColor: colors.danger, borderWidth: 2 },
  dimmed: { opacity: 0.5 },
  pressed: { backgroundColor: colors.surfaceAlt },
  text: { color: colors.text, fontSize: 16 },
});
