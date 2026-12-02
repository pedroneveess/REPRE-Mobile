import { View, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import AppText from '../ui/AppText';
import Avatar from '../ui/Avatar';
import type { Notice } from '../../types/models';
import { spacing } from '../../theme';
export default function NoticeCard({ notice }: { notice: Notice }) {
  return (
    <Card>
      <View style={styles.author}>
        <Avatar initials={notice.initials} />
        <AppText variant="small" tone="muted">
          {notice.author} · {notice.date}
        </AppText>
      </View>
      <AppText variant="heading">{notice.title}</AppText>
      <AppText tone="muted">{notice.message}</AppText>
    </Card>
  );
}
const styles = StyleSheet.create({
  author: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
