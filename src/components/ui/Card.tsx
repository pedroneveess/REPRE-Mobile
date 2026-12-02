import { View, StyleSheet, type ViewProps } from 'react-native';
import { colors, sizes, spacing } from '../../theme';

export default function Card({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: sizes.border,
    borderColor: colors.border,
    borderRadius: sizes.radii.large,
    padding: spacing.lg,
    gap: spacing.sm,
  },
});
