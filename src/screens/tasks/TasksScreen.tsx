import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import FloatingButton from '../../components/ui/FloatingButton';
import SegmentedControl from '../../components/ui/SegmentedControl';
import Sheet from '../../components/ui/Sheet';
import Feedback from '../../components/ui/Feedback';
import StateMessage from '../../components/feedback/StateMessage';
import TaskCard from '../../components/tasks/TaskCard';
import TaskForm from '../../components/tasks/TaskForm';
import { demo, saveTasks } from '../../data/demo';
import { classroom } from '../../data/classroom';

export default function TasksScreen() {
  const [tasks, setTasks] = useState(demo.tasks);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState('');
  useFocusEffect(
    useCallback(() => {
      setTasks([...demo.tasks]);
    }, []),
  );
  function toggle(id: string) {
    saveTasks(
      demo.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
    setTasks([...demo.tasks]);
  }
  const groups = [
    {
      title: 'Em atraso',
      items: tasks.filter((task) => task.overdue && !task.completed),
    },
    {
      title: 'Esta semana',
      items: tasks.filter((task) => !task.overdue && !task.completed),
    },
    { title: 'Concluídas', items: tasks.filter((task) => task.completed) },
  ];
  return (
    <Screen
      title="Tarefas"
      chip={classroom.name}
      active="Tarefas"
      floating={
        demo.user.role === 'representative' && (
          <FloatingButton
            label="Nova tarefa"
            onPress={() => setCreating(true)}
          />
        )
      }
    >
      <SegmentedControl
        options={['Lista', 'Quadro', 'Calendário']}
        value="Lista"
        onChange={(value) => {
          if (value === 'Quadro') router.replace('/tasks/board');
          if (value === 'Calendário') router.push('/events');
        }}
      />
      <Feedback message={message} />
      {groups.flatMap((group) =>
        group.items.length
          ? [
              <AppText key={group.title} variant="caption" tone="muted">
                {group.title} · {group.items.length}
              </AppText>,
              ...group.items.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={() => toggle(task.id)}
                  onOpen={() =>
                    router.push({
                      pathname: '/tasks/[id]',
                      params: { id: task.id },
                    })
                  }
                />
              )),
            ]
          : [],
      )}
      {!tasks.length && (
        <StateMessage
          title="Nenhuma tarefa por aqui"
          description="Quando o representante criar tarefas, elas aparecem nesta lista."
        />
      )}
      <Sheet
        title="Nova tarefa"
        visible={creating}
        onClose={() => setCreating(false)}
      >
        {creating && (
          <TaskForm
            onSave={(task) => {
              saveTasks([...demo.tasks, task]);
              setTasks([...demo.tasks]);
              setCreating(false);
              setMessage('Tarefa criada com sucesso.');
            }}
          />
        )}
      </Sheet>
    </Screen>
  );
}
