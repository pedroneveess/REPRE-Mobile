import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import Feedback from '../../components/ui/Feedback';
import Button from '../../components/ui/Button';
import StateMessage from '../../components/feedback/StateMessage';
import { classroom } from '../../data/classroom';
export default function EmptyScreen() {
  return (
    <Screen title="Tarefas" chip={classroom.name} active="Tarefas">
      <Feedback message="Tarefa excluída com sucesso." />
      <StateMessage
        title="Nenhuma tarefa por aqui"
        description="Quando o representante criar tarefas, elas aparecem nesta lista."
      >
        <Button
          label="Voltar às tarefas"
          variant="secondary"
          onPress={() => router.replace('/tasks')}
        />
      </StateMessage>
    </Screen>
  );
}
