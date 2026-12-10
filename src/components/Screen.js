import { RefreshControl, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing } from '../config/theme';

// Contentor base de todos os ecrãs: fundo escuro, margens, scroll e (opcional) puxar para atualizar
export default function Screen({ children, style, refreshing = false, onRefresh }) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.content, style]}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} colors={[colors.accent]} />
        ) : undefined
      }
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
});
