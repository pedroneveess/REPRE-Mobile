import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import TaskCard from '../../components/tasks/TaskCard';
import NoticeCard from '../../components/notices/NoticeCard';
import Button from '../../components/ui/Button';
import { demo, saveTasks } from '../../data/demo';
import { classroom } from '../../data/classroom';

export default function HomeScreen() {
  const [tasks, setTasks] = useState(demo.tasks);
  useFocusEffect(useCallback(() => setTasks([...demo.tasks]), []));
  return (
    <Screen
      title={'Olá, ' + demo.user.name.split(' ')[0]}
      chip={classroom.name}
      active="Tarefas"
    >
      <AppText variant="caption" tone="muted">
        Próximas entregas
      </AppText>
      {tasks
        .filter((task) => !task.completed && !task.overdue)
        .slice(0, 2)
        .map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onOpen={() =>
              router.push({ pathname: '/tasks/[id]', params: { id: task.id } })
            }
            onToggle={() => {
              saveTasks(
                demo.tasks.map((item) =>
                  item.id === task.id
                    ? { ...item, completed: !item.completed }
                    : item,
                ),
              );
              setTasks([...demo.tasks]);
            }}
          />
        ))}
      <Card>
        <AppText variant="heading">Seu progresso</AppText>
        <AppText variant="number">67%</AppText>
        <ProgressBar value={67} />
      </Card>
      <AppText variant="caption" tone="muted">
        Avisos recentes
      </AppText>
      {demo.notices.slice(0, 2).map((notice) => (
        <NoticeCard key={notice.id} notice={notice} />
      ))}
      <Button
        label="Ver todas as tarefas"
        variant="secondary"
        onPress={() => router.replace('/tasks')}
      />
    </Screen>
  );
}
