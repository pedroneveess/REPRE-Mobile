import { useState } from 'react';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Button from '../../components/ui/Button';
import Sheet from '../../components/ui/Sheet';
import Feedback from '../../components/ui/Feedback';
import EventCard from '../../components/events/EventCard';
import StateMessage from '../../components/feedback/StateMessage';
import { demo, saveEvents } from '../../data/demo';
import type { SchoolEvent } from '../../types/models';

export default function ManageEventsScreen() {
  const [events, setEvents] = useState(demo.events);
  const [selected, setSelected] = useState<SchoolEvent | null>(null);
  const [feedback, setFeedback] = useState('');
  return (
    <Screen title="Eventos" back>
      {demo.user.role !== 'representative' ? (
        <StateMessage
          code="403"
          title="Você não tem acesso"
          description="Somente o representante pode gerenciar eventos."
          icon="lock"
        />
      ) : (
        <>
          <AppText variant="heading">Eventos cadastrados</AppText>
          <Feedback message={feedback} />
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={() => setSelected(event)}
            />
          ))}
          {!events.length && (
            <AppText tone="muted">Nenhum evento cadastrado.</AppText>
          )}
          <Sheet
            title="Excluir evento?"
            visible={!!selected}
            onClose={() => setSelected(null)}
          >
            <AppText tone="muted">
              O evento some do calendário da turma.
            </AppText>
            <Button
              label="Excluir evento"
              variant="danger"
              onPress={() => {
                saveEvents(
                  demo.events.filter((event) => event.id !== selected?.id),
                );
                setEvents([...demo.events]);
                setSelected(null);
                setFeedback('Evento excluído com sucesso.');
              }}
            />
            <Button
              label="Cancelar"
              variant="secondary"
              onPress={() => setSelected(null)}
            />
          </Sheet>
        </>
      )}
    </Screen>
  );
}
