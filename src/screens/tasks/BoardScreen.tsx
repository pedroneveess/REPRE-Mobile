import { useCallback, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import SegmentedControl from '../../components/ui/SegmentedControl';
import TaskCard from '../../components/tasks/TaskCard';
import { demo } from '../../data/demo';
import { classroom } from '../../data/classroom';
import { colors, sizes, spacing } from '../../theme';

export default function BoardScreen() {
  const [tasks, setTasks] = useState(demo.tasks);
  useFocusEffect(useCallback(() => setTasks([...demo.tasks]), []));
  const columns = [
    {
      title: 'Em atraso',
      count: '1',
      tasks: tasks.filter((task) => task.overdue && !task.completed),
    },
    {
      title: 'Pendentes',
      count: '3',
      tasks: tasks.filter((task) => !task.overdue && !task.completed),
    },
    {
      title: 'Concluídas',
      count: '12',
      tasks: tasks.filter((task) => task.completed),
    },
  ];
  return (
    <Screen title="Tarefas" chip={classroom.name} active="Tarefas">
      <SegmentedControl
        options={['Lista', 'Quadro', 'Calendário']}
        value="Quadro"
        onChange={(value) => {
          if (value === 'Lista') router.replace('/tasks');
          if (value === 'Calendário') router.push('/events');
        }}
      />
      <ScrollView horizontal contentContainerStyle={styles.columns}>
        {columns.map((column) => (
          <View key={column.title} style={styles.column}>
            <View style={styles.row}>
              <AppText variant="heading">{column.title}</AppText>
              <AppText variant="caption" tone="muted">
                {column.count}
              </AppText>
            </View>
            {column.tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onOpen={() =>
                  router.push({
                    pathname: '/tasks/[id]',
                    params: { id: task.id },
                  })
                }
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
const styles = StyleSheet.create({
  columns: { gap: spacing.md, alignItems: 'flex-start' },
  column: {
    width: sizes.boardColumn,
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.column,
    borderRadius: sizes.radii.large,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
