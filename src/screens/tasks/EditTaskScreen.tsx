import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/AppText';
import TaskForm from '../../components/tasks/TaskForm';
import StateMessage from '../../components/feedback/StateMessage';
import { demo } from '../../data/demo';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = demo.tasks.find((item) => item.id === id);
  return (
    <Screen title="Tarefa" active="Tarefas" back>
      {demo.user.role !== 'representative' ? (
        <StateMessage
          code="403"
          icon="lock"
          title="Você não tem acesso"
          description="Somente o representante da turma pode editar tarefas."
        />
      ) : task ? (
        <Card>
          <AppText variant="highlight">Editar tarefa</AppText>
          <TaskForm
            task={task}
            onSave={(updated) => {
              demo.tasks = demo.tasks.map((item) =>
                item.id === id ? updated : item,
              );
              router.back();
            }}
          />
        </Card>
      ) : (
        <StateMessage
          title="Tarefa não encontrada"
          description="Volte para a lista de tarefas."
        />
      )}
    </Screen>
  );
}
