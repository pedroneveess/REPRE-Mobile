import { View, StyleSheet } from 'react-native';
import { colors, sizes } from '../../theme';

export default function ProgressBar({ value }: { value: number }) {
  const percentage = Math.min(100, Math.max(0, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: percentage }}
      style={styles.track}
    >
      <View style={[styles.fill, { flex: percentage }]} />
      <View style={{ flex: 100 - percentage }} />
    </View>
  );
}
const styles = StyleSheet.create({
  track: {
    height: sizes.progress,
    backgroundColor: colors.track,
    borderRadius: sizes.radii.pill,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fill: { backgroundColor: colors.primary, borderRadius: sizes.radii.pill },
});
