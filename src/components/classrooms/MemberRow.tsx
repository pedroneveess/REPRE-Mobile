import { View, StyleSheet } from 'react-native';
import Avatar from '../ui/Avatar';
import AppText from '../ui/AppText';
import type { Member } from '../../types/models';
import { sizes, spacing } from '../../theme';

export default function MemberRow({ member }: { member: Member }) {
  return (
    <View style={styles.row}>
      <Avatar initials={member.name.charAt(0)} />
      <View style={styles.text}>
        <AppText variant="bodyBold">{member.name}</AppText>
        <AppText variant="small" tone="muted">
          {member.role === 'representative' ? 'Representante' : 'Aluno'}
        </AppText>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  text: { flex: sizes.flex, gap: spacing.tiny },
});
