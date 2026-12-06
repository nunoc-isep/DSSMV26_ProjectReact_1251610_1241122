import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../config/theme';
import SongListItem from './SongListItem';

export default function SongList({ data, actionLabel, onAction, emptyText = 'Sem músicas.' }) {
  if (data.length === 0) {
    return <Text style={styles.empty}>{emptyText}</Text>;
  }
  return (
    <View style={styles.list}>
      {data.map((song) => (
        <SongListItem key={song.itunesId} song={song} actionLabel={actionLabel} onAction={() => onAction(song)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  empty: { color: colors.muted, fontSize: 14 },
});
