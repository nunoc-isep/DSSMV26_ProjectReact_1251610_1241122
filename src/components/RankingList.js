import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../config/theme';
import RankingListItem from './RankingListItem';

export default function RankingList({ data, myUid, emptyText = 'Ainda ninguém jogou este desafio.' }) {
  if (data.length === 0) {
    return <Text style={styles.empty}>{emptyText}</Text>;
  }
  return (
    <View style={styles.list}>
      {data.map((entry, index) => (
        <RankingListItem key={entry.uid} position={index + 1} entry={entry} highlight={entry.uid === myUid} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  empty: { color: colors.muted, fontSize: 15, textAlign: 'center', marginTop: 24 },
});
