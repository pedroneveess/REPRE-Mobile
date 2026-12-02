import { View, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import AppText from '../ui/AppText';
import PriorityTag from './PriorityTag';
import type { Task } from '../../types/models';
import { colors, sizes, spacing } from '../../theme';

type Props = { task: Task; onOpen: () => void; onToggle?: () => void };
export default function TaskCard({ task, onOpen, onToggle }: Props) {
  const due =
    task.due.slice(0, 5) +
    (task.overdue || task.completed ? '' : ' ' + task.due.slice(11));
  return (
    <View style={styles.card}>
      {onToggle && (
        <Pressable
          accessibilityRole="checkbox"
          accessibilityLabel={'Concluir ' + task.title}
          accessibilityState={{ checked: task.completed }}
          onPress={onToggle}
          hitSlop={spacing.sm}
          style={[styles.checkbox, task.completed && styles.checked]}
        >
          {task.completed && (
            <Feather name="check" size={sizes.icon} color={colors.onPrimary} />
          )}
        </Pressable>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Abrir ' + task.title}
        onPress={onOpen}
        style={styles.text}
      >
        <AppText variant="task" style={task.completed && styles.completed}>
          {task.title}
        </AppText>
        <AppText variant="small" tone="muted">
          {task.subject} · {due}
        </AppText>
      </Pressable>
      <PriorityTag priority={task.priority} />
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderWidth: sizes.border,
    borderColor: colors.border,
    borderRadius: sizes.radii.large,
  },
  checkbox: {
    width: sizes.checkbox,
    height: sizes.checkbox,
    borderWidth: sizes.strongBorder,
    borderColor: colors.inputBorder,
    borderRadius: sizes.radii.small,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: { backgroundColor: colors.primary, borderColor: colors.primary },
  completed: { textDecorationLine: 'line-through', color: colors.muted },
  text: { flex: sizes.flex, gap: spacing.tiny },
});
