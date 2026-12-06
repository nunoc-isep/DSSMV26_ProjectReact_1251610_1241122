import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../config/theme';

export default function Button({ title, onPress, variant = 'primary', small = false, disabled = false, style }) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        primary ? styles.primary : styles.outline,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, small && styles.textSmall]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  small: { minHeight: 44, paddingHorizontal: 14, borderRadius: 10 },
  primary: { backgroundColor: colors.primary },
  outline: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.45 },
  text: { color: colors.text, fontSize: 16, fontWeight: '600' },
  textSmall: { fontSize: 14 },
});
