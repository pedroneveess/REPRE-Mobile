import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, sizes, spacing } from '../../theme';

export default function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <AppText variant="caption" tone="primaryDark">
        {label}
      </AppText>
    </View>
  );
}
const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.primaryLight,
    minHeight: sizes.chip,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: sizes.radii.pill,
    alignSelf: 'flex-start',
    justifyContent: 'center',
  },
});
