import { useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import AppText from '../ui/AppText';
import IconButton from '../ui/IconButton';
import { colors, sizes, spacing } from '../../theme';

export default function Calendar({
  dates,
  onSelect,
}: {
  dates: string[];
  onSelect: (date: string | null) => void;
}) {
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const [selected, setSelected] = useState<string | null>(null);
  const start = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const total = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const length = Math.ceil((start + total) / 7) * 7;
  function changeMonth(offset: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));
    setSelected(null);
    onSelect(null);
  }
  return (
    <Card>
      <View style={styles.heading}>
        <IconButton
          label="Mês anterior"
          icon="chevron-left"
          onPress={() => changeMonth(-1)}
        />
        <AppText variant="heading">
          {month.toLocaleDateString('pt-BR', {
            month: 'long',
            year: 'numeric',
          })}
        </AppText>
        <IconButton
          label="Próximo mês"
          icon="chevron-right"
          onPress={() => changeMonth(1)}
        />
      </View>
      <View style={styles.grid}>
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => (
          <View key={'weekday-' + index} style={styles.cell}>
            <AppText variant="caption" tone="muted">
              {day}
            </AppText>
          </View>
        ))}
        {Array.from({ length }, (_, index) => {
          const date = new Date(
            month.getFullYear(),
            month.getMonth(),
            index - start + 1,
          );
          const key =
            String(date.getDate()).padStart(2, '0') +
            '/' +
            String(date.getMonth() + 1).padStart(2, '0') +
            '/' +
            date.getFullYear();
          const current = date.getMonth() === month.getMonth();
          const active = selected === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={key}
              accessibilityState={{ selected: active }}
              style={styles.cell}
              onPress={() => {
                setSelected(active ? null : key);
                onSelect(active ? null : key);
              }}
            >
              <View style={[styles.day, active && styles.selected]}>
                <AppText
                  variant="bodyBold"
                  tone={active ? 'onPrimary' : current ? 'text' : 'muted'}
                >
                  {date.getDate()}
                </AppText>
                {dates.includes(key) && (
                  <View style={[styles.dot, active && styles.activeDot]} />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}
const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: sizes.weekColumn,
    minHeight: sizes.calendarCell,
    alignItems: 'center',
    justifyContent: 'center',
  },
  day: {
    width: sizes.avatar,
    height: sizes.avatar,
    borderRadius: sizes.radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.tiny,
  },
  selected: { backgroundColor: colors.primary },
  dot: {
    height: sizes.calendarDot,
    width: sizes.calendarDot,
    borderRadius: sizes.radii.pill,
    backgroundColor: colors.primary,
  },
  activeDot: { backgroundColor: colors.onPrimary },
});
