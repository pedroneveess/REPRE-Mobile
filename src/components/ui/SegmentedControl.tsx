import { View, Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, sizes, spacing } from '../../theme';

type Props = {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};
export default function SegmentedControl({ options, value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityState={{ selected: value === option }}
          onPress={() => onChange(option)}
          style={[styles.option, value === option && styles.selected]}
        >
          <AppText
            variant="bodyBold"
            tone={value === option ? 'primaryDark' : 'text'}
          >
            {option}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm },
  option: {
    flex: sizes.flex,
    minHeight: sizes.control,
    borderWidth: sizes.border,
    borderColor: colors.inputBorder,
    borderRadius: sizes.radii.medium,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    padding: spacing.sm,
  },
  selected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
});
