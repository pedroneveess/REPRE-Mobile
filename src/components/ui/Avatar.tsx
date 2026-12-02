import { View, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, sizes } from '../../theme';
export default function Avatar({ initials }: { initials: string }) {
  return (
    <View style={styles.avatar}>
      <AppText variant="caption" tone="primaryDark">
        {initials}
      </AppText>
    </View>
  );
}
const styles = StyleSheet.create({
  avatar: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: sizes.radii.pill,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
