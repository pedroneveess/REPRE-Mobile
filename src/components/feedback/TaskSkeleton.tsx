import { View, StyleSheet } from 'react-native';
import { colors, sizes, spacing } from '../../theme';
export default function TaskSkeleton() {
  return (
    <View accessibilityLabel="Carregando tarefa" style={styles.card}>
      <View style={styles.check} />
      <View style={styles.text}>
        <View style={styles.title} />
        <View style={styles.subtitle} />
      </View>
      <View style={styles.tag} />
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: sizes.radii.large,
    borderWidth: sizes.border,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  check: {
    width: sizes.checkbox,
    height: sizes.checkbox,
    backgroundColor: colors.track,
    borderRadius: sizes.radii.small,
  },
  text: { flex: sizes.flex, gap: spacing.sm },
  title: {
    width: sizes.skeletonTitle,
    maxWidth: sizes.full,
    height: sizes.skeletonLine,
    backgroundColor: colors.track,
    borderRadius: sizes.radii.tiny,
  },
  subtitle: {
    width: sizes.skeletonSubtitle,
    height: sizes.skeletonSmall,
    backgroundColor: colors.track,
    borderRadius: sizes.radii.tiny,
  },
  tag: {
    width: sizes.control,
    height: sizes.tag,
    borderRadius: sizes.radii.small,
    backgroundColor: colors.track,
  },
});
