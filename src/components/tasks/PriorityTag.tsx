import { View, StyleSheet } from 'react-native';
import AppText from '../ui/AppText';
import type { Priority } from '../../types/models';
import { colors, sizes, spacing } from '../../theme';

export default function PriorityTag({ priority }: { priority: Priority }) {
  return (
    <View style={[styles.tag, styles[priority]]}>
      <AppText
        variant="caption"
        tone={
          priority === 'Alta'
            ? 'danger'
            : priority === 'Média'
              ? 'mediumText'
              : 'success'
        }
      >
        {priority}
      </AppText>
    </View>
  );
}
const styles = StyleSheet.create({
  tag: {
    width: sizes.tagWidth,
    minHeight: sizes.tag,
    borderRadius: sizes.radii.small,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Alta: { backgroundColor: colors.highBackground },
  Média: { backgroundColor: colors.mediumBackground },
  Baixa: { backgroundColor: colors.lowBackground },
});
