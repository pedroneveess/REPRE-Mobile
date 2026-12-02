import { View, StyleSheet } from 'react-native';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import { performance } from '../../data/performance';
import { sizes, spacing } from '../../theme';

export default function PerformanceScreen() {
  return (
    <Screen title="Desempenho" chip={performance.month} active="Desempenho">
      <Card>
        <AppText variant="heading">Progresso do mês</AppText>
        <AppText variant="number">{performance.percent}%</AppText>
        <AppText variant="small" tone="muted">
          {performance.completed} de {performance.total} tarefas concluídas
        </AppText>
        <ProgressBar value={performance.percent} />
      </Card>
      <View style={styles.row}>
        <Card style={styles.stat}>
          <AppText variant="small" tone="muted">
            Pendentes
          </AppText>
          <AppText variant="number">{performance.pending}</AppText>
        </Card>
        <Card style={styles.stat}>
          <AppText variant="small" tone="muted">
            Em atraso
          </AppText>
          <AppText variant="number" tone="danger">
            {performance.overdue}
          </AppText>
        </Card>
      </View>
      <Card>
        <AppText variant="heading">Por prioridade</AppText>
        {performance.priorities.map((priority) => (
          <View key={priority.label} style={styles.priority}>
            <View style={styles.label}>
              <AppText variant="small">{priority.label}</AppText>
              <AppText variant="small" tone="muted">
                {priority.completed} de {priority.total}
              </AppText>
            </View>
            <ProgressBar value={priority.percent} />
          </View>
        ))}
      </Card>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: sizes.flex },
  priority: { gap: spacing.xs, marginTop: spacing.label },
  label: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: sizes.priorityLabel,
  },
});
