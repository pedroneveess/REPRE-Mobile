import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import { colors, sizes } from '../../theme';

type Props = {
  icon: React.ComponentProps<typeof Feather>['name'];
  label: string;
  onPress: () => void;
  danger?: boolean;
};
export default function IconButton({ icon, label, onPress, danger }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.button}
    >
      <Feather
        name={icon}
        size={sizes.actionIcon}
        color={danger ? colors.danger : colors.primaryDark}
      />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    width: sizes.control,
    height: sizes.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
