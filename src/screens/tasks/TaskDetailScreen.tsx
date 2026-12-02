import { useCallback, useState } from 'react';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Sheet from '../../components/ui/Sheet';
import ProgressBar from '../../components/ui/ProgressBar';
import PriorityTag from '../../components/tasks/PriorityTag';
import StateMessage from '../../components/feedback/StateMessage';
import { demo, saveTasks } from '../../data/demo';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [task, setTask] = useState(demo.tasks.find((item) => item.id === id));
  const [deleting, setDeleting] = useState(false);
  useFocusEffect(
    useCallback(() => setTask(demo.tasks.find((item) => item.id === id)), [id]),
  );
  if (!task)
    return (
      <Screen title="Tarefa" active="Tarefas" back>
        <StateMessage
          title="Tarefa não encontrada"
          description="Esta tarefa foi removida ou não está mais disponível."
        >
          <Button
            label="Voltar às tarefas"
            onPress={() => router.replace('/tasks')}
          />
        </StateMessage>
      </Screen>
    );
  function toggle() {
    if (!task) return;
    const updated = { ...task, completed: !task.completed };
    saveTasks(demo.tasks.map((item) => (item.id === id ? updated : item)));
    setTask(updated);
  }
  return (
    <Screen title="Tarefas" active="Tarefas" back>
      <Card>
        <AppText variant="title">{task.title}</AppText>
        <AppText tone="muted">
          Entrega {task.due.slice(0, 5)} às {task.due.slice(11)}
        </AppText>
        <PriorityTag priority={task.priority} />
      </Card>
      <Card>
        <AppText variant="heading">Descrição</AppText>
        <AppText>{task.description || 'Nenhuma descrição adicionada.'}</AppText>
      </Card>
      <Card>
        <AppText variant="heading">Quem já concluiu</AppText>
        <AppText variant="number">12 de 18</AppText>
        <ProgressBar value={67} />
      </Card>
      <Button
        label={
          task.completed ? 'Marcar como pendente' : 'Marcar como concluída'
        }
        onPress={toggle}
      />
      {demo.user.role === 'representative' && (
        <>
          <Button
            label="Editar tarefa"
            variant="secondary"
            onPress={() =>
              router.push({ pathname: '/tasks/edit', params: { id } })
            }
          />
          <Button
            label="Excluir tarefa"
            variant="danger"
            onPress={() => setDeleting(true)}
          />
        </>
      )}
      <Sheet
        visible={deleting}
        title="Excluir tarefa?"
        onClose={() => setDeleting(false)}
      >
        <AppText tone="muted">
          A tarefa será removida da lista da turma.
        </AppText>
        <Button
          label="Excluir tarefa"
          variant="danger"
          onPress={() => {
            saveTasks(demo.tasks.filter((item) => item.id !== id));
            setDeleting(false);
            router.replace(demo.tasks.length ? '/tasks' : '/states/empty');
          }}
        />
        <Button
          label="Cancelar"
          variant="secondary"
          onPress={() => setDeleting(false)}
        />
      </Sheet>
    </Screen>
  );
}
