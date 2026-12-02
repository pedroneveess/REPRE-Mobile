import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, sizes, spacing } from '../../theme';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
};
export default function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <AppText
        variant="bodyBold"
        tone={variant === 'secondary' ? 'primaryDark' : 'onPrimary'}
      >
        {label}
      </AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: {
    minHeight: sizes.control,
    borderRadius: sizes.radii.medium,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.inputBorder,
    borderWidth: sizes.border,
  },
  danger: { backgroundColor: colors.danger },
  pressed: { opacity: sizes.pressed },
  disabled: { opacity: sizes.disabled },
});
