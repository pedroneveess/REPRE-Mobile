import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import FloatingButton from '../../components/ui/FloatingButton';
import Button from '../../components/ui/Button';
import Calendar from '../../components/events/Calendar';
import EventCard from '../../components/events/EventCard';
import { demo } from '../../data/demo';

export default function EventsScreen() {
  const [events, setEvents] = useState(demo.events);
  const [date, setDate] = useState<string | null>(null);
  useFocusEffect(useCallback(() => setEvents([...demo.events]), []));
  const visible = events.filter(
    (event) => !date || event.start.startsWith(date),
  );
  return (
    <Screen
      title="Eventos"
      back
      floating={
        demo.user.role === 'representative' && (
          <FloatingButton
            label="Novo evento"
            onPress={() => router.push('/events/new')}
          />
        )
      }
    >
      <Calendar
        dates={events.map((event) => event.start.slice(0, 10))}
        onSelect={setDate}
      />
      <AppText variant="caption" tone="muted">
        {date ? 'Eventos em ' + date : 'Próximos'}
      </AppText>
      {visible.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
      {!visible.length && (
        <AppText tone="muted">Nenhum evento nesta data.</AppText>
      )}
      {demo.user.role === 'representative' && (
        <Button
          label="Gerenciar eventos"
          variant="secondary"
          onPress={() => router.push('/events/manage')}
        />
      )}
    </Screen>
  );
}
