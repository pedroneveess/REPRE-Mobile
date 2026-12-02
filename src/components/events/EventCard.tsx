import { View, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import AppText from '../ui/AppText';
import IconButton from '../ui/IconButton';
import type { SchoolEvent } from '../../types/models';
import { sizes, spacing } from '../../theme';
export default function EventCard({
  event,
  onDelete,
}: {
  event: SchoolEvent;
  onDelete?: () => void;
}) {
  return (
    <Card>
      <View style={styles.row}>
        <View style={styles.text}>
          <AppText variant="heading">
            {event.start.slice(0, 5)} · {event.title}
          </AppText>
          <AppText variant="small" tone="muted">
            {event.type} · {event.start.slice(11)}
          </AppText>
        </View>
        {onDelete && (
          <IconButton
            label={'Excluir ' + event.title}
            icon="trash-2"
            danger
            onPress={onDelete}
          />
        )}
      </View>
    </Card>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  text: { flex: sizes.flex, gap: spacing.sm },
});
