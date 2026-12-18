import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../config/theme';
import RankingListItem from './RankingListItem';

// `format(entry)` devolve o texto do valor à direita; por defeito mostra os pontos.
// Entradas agregadas por apelido têm `uids` (os jogadores que usam esse apelido).
const isMine = (entry, myUid) => (entry.uids ? entry.uids.includes(myUid) : entry.uid === myUid);

export default function RankingList({ data, myUid, format, emptyText = 'Ainda ninguém jogou este desafio.' }) {
  if (data.length === 0) {
    return <Text style={styles.empty}>{emptyText}</Text>;
  }
  return (
    <View style={styles.list}>
      {data.map((entry, index) => (
        <RankingListItem
          key={entry.id}
          position={index + 1}
          entry={entry}
          highlight={isMine(entry, myUid)}
          valueText={format ? format(entry) : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  empty: { color: colors.muted, fontSize: 15, textAlign: 'center', marginTop: 24 },
});
