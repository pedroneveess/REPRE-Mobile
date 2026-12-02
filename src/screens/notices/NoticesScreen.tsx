import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { ScrollView, Pressable, StyleSheet } from 'react-native';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import FloatingButton from '../../components/ui/FloatingButton';
import Sheet from '../../components/ui/Sheet';
import Feedback from '../../components/ui/Feedback';
import StateMessage from '../../components/feedback/StateMessage';
import NoticeCard from '../../components/notices/NoticeCard';
import NoticeForm from '../../components/notices/NoticeForm';
import { demo, saveNotices } from '../../data/demo';
import { colors, sizes, spacing } from '../../theme';

export default function NoticesScreen() {
  const [filter, setFilter] = useState('Todos');
  const [notices, setNotices] = useState(demo.notices);
  const [creating, setCreating] = useState(false);
  const [feedback, setFeedback] = useState('');
  useFocusEffect(useCallback(() => setNotices([...demo.notices]), []));
  const visible = notices.filter(
    (notice) => filter === 'Todos' || notice.audience === filter,
  );
  return (
    <Screen
      title="Avisos"
      active="Avisos"
      floating={
        demo.user.role === 'representative' && (
          <FloatingButton
            label="Novo aviso"
            onPress={() => setCreating(true)}
          />
        )
      }
    >
      <ScrollView
        horizontal
        style={styles.filterScroll}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {['Todos', 'Turma', 'Grêmio', 'Atlética'].map((value) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: value === filter }}
            style={[styles.chip, value === filter && styles.selected]}
            onPress={() => setFilter(value)}
          >
            <AppText
              variant="caption"
              tone={value === filter ? 'onPrimary' : 'muted'}
            >
              {value}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
      <Feedback message={feedback} />
      {visible.map((notice) => (
        <NoticeCard key={notice.id} notice={notice} />
      ))}
      {!visible.length && (
        <StateMessage
          title="Nenhum aviso por aqui"
          description="Os próximos comunicados aparecem aqui."
          icon="bell"
        />
      )}
      <Sheet
        visible={creating}
        title="Novo aviso"
        onClose={() => setCreating(false)}
      >
        {creating && (
          <NoticeForm
            onSave={(notice) => {
              saveNotices([notice, ...demo.notices]);
              setNotices([...demo.notices]);
              setCreating(false);
              setFilter('Todos');
              setFeedback('Aviso publicado com sucesso.');
            }}
          />
        )}
      </Sheet>
    </Screen>
  );
}
const styles = StyleSheet.create({
  filterScroll: { flexGrow: sizes.hidden, flexShrink: sizes.hidden },
  filters: {
    gap: spacing.sm,
    alignItems: 'flex-start',
    paddingBottom: spacing.xs,
  },
  chip: {
    minHeight: sizes.chip,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.label,
    borderRadius: sizes.radii.pill,
    borderWidth: sizes.border,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
});
