import { View, StyleSheet } from 'react-native';
import AppText from '../ui/AppText';
import SegmentedControl from '../ui/SegmentedControl';
import type { Priority } from '../../types/models';
import { spacing } from '../../theme';

export default function PrioritySelector({
  value,
  onChange,
}: {
  value: Priority;
  onChange: (value: Priority) => void;
}) {
  return (
    <View style={styles.group}>
      <AppText variant="bodyBold">Prioridade</AppText>
      <SegmentedControl
        options={['Baixa', 'Média', 'Alta']}
        value={value}
        onChange={(option) => onChange(option as Priority)}
      />
    </View>
  );
}
const styles = StyleSheet.create({ group: { gap: spacing.label } });
