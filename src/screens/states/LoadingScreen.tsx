import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Button from '../../components/ui/Button';
import TaskSkeleton from '../../components/feedback/TaskSkeleton';
export default function LoadingScreen() {
  return (
    <Screen title="Tarefas" active="Tarefas">
      <AppText tone="muted">Carregando as tarefas…</AppText>
      {[0, 1, 2, 3].map((index) => (
        <TaskSkeleton key={index} />
      ))}
      <Button
        label="Voltar às tarefas"
        variant="secondary"
        onPress={() => router.replace('/tasks')}
      />
    </Screen>
  );
}
