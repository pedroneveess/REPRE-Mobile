import { Feather } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import AppText from '../ui/AppText';
import { colors, sizes, spacing } from '../../theme';

type Props = {
  title: string;
  description: string;
  code?: string;
  icon?: React.ComponentProps<typeof Feather>['name'];
  danger?: boolean;
  children?: React.ReactNode;
};
export default function StateMessage({
  title,
  description,
  code,
  icon = 'inbox',
  danger,
  children,
}: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.circle, danger && styles.danger]}>
        <Feather
          name={icon}
          size={sizes.stateIcon}
          color={danger ? colors.danger : colors.primary}
        />
      </View>
      {code && <AppText variant="number">{code}</AppText>}
      <AppText variant="title" style={styles.center}>
        {title}
      </AppText>
      <AppText tone="muted" style={styles.center}>
        {description}
      </AppText>
      <View style={styles.actions}>{children}</View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrapper: {
    flex: sizes.flex,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.sm,
  },
  circle: {
    width: sizes.stateCircle,
    height: sizes.stateCircle,
    backgroundColor: colors.primaryLight,
    borderRadius: sizes.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: { backgroundColor: colors.highBackground },
  center: { textAlign: 'center' },
  actions: { width: sizes.full, gap: spacing.md },
});
