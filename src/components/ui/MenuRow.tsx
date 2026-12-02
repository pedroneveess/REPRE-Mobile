import { Pressable, View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import AppText from './AppText';
import { colors, sizes, spacing } from '../../theme';

type Props = {
  label: string;
  subtitle?: string;
  onPress: () => void;
  icon?: React.ComponentProps<typeof Feather>['name'];
  danger?: boolean;
};
export default function MenuRow({
  label,
  subtitle,
  onPress,
  icon,
  danger,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.row}
    >
      {icon && (
        <Feather
          name={icon}
          size={sizes.actionIcon}
          color={danger ? colors.danger : colors.primaryDark}
        />
      )}
      <View style={styles.text}>
        <AppText variant="bodyBold" tone={danger ? 'danger' : 'text'}>
          {label}
        </AppText>
        {subtitle && (
          <AppText variant="small" tone="muted">
            {subtitle}
          </AppText>
        )}
      </View>
      <Feather name="chevron-right" size={sizes.icon} color={colors.muted} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: {
    minHeight: sizes.fab,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  text: { flex: sizes.flex, gap: spacing.xs },
});
