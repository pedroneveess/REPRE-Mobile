import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, sizes, spacing } from '../../theme';

export default function Feedback({
  message,
  error = false,
}: {
  message: string;
  error?: boolean;
}) {
  if (!message) return null;
  return (
    <View style={[styles.box, error && styles.error]}>
      <AppText
        accessibilityLiveRegion="polite"
        variant="small"
        tone={error ? 'danger' : 'success'}
      >
        {message}
      </AppText>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    padding: spacing.md,
    borderRadius: sizes.radii.medium,
    backgroundColor: colors.lowBackground,
  },
  error: { backgroundColor: colors.highBackground },
});
