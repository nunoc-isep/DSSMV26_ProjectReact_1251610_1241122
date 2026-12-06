import { ScrollView, StyleSheet } from 'react-native';
import { colors, spacing } from '../config/theme';

// Contentor base de todos os ecrãs: fundo escuro, margens e scroll
export default function Screen({ children, style }) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.content, style]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
});
