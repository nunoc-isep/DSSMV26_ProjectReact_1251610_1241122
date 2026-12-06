import { StyleSheet, Text } from 'react-native';
import { colors } from '../config/theme';

export default function SectionLabel({ children }) {
  return <Text style={styles.label}>{String(children).toUpperCase()}</Text>;
}

const styles = StyleSheet.create({
  label: { color: colors.muted, fontSize: 13, fontWeight: '700', marginTop: 4 },
});
