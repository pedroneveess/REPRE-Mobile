import { useState } from 'react';
import { View, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import AppText from './AppText';
import { colors, sizes, spacing, typography } from '../../theme';

type Props = TextInputProps & { label: string; error?: string };
export default function Field({
  label,
  error,
  multiline,
  style,
  ...props
}: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.group}>
      <AppText variant="bodyBold">{label}</AppText>
      <TextInput
        {...props}
        accessibilityLabel={label}
        multiline={multiline}
        placeholderTextColor={colors.muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          multiline && styles.multiline,
          focused && styles.focused,
          !!error && styles.invalid,
          style,
        ]}
      />
      {!!error && (
        <AppText accessibilityLiveRegion="polite" variant="small" tone="danger">
          {error}
        </AppText>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  group: { gap: spacing.label, width: sizes.full },
  input: {
    ...typography.body,
    minHeight: sizes.control,
    color: colors.text,
    backgroundColor: colors.surface,
    borderColor: colors.inputBorder,
    borderWidth: sizes.border,
    borderRadius: sizes.radii.medium,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  multiline: { minHeight: sizes.multiline, textAlignVertical: 'top' },
  focused: { borderColor: colors.primary },
  invalid: { borderColor: colors.danger },
});
