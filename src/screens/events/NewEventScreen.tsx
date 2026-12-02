import { useState } from 'react';
import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/AppText';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import SegmentedControl from '../../components/ui/SegmentedControl';
import Feedback from '../../components/ui/Feedback';
import StateMessage from '../../components/feedback/StateMessage';
import { demo, saveEvents } from '../../data/demo';
import { isDate, dateValue } from '../../data/validation';

export default function NewEventScreen() {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Outro');
  const [description, setDescription] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  function save() {
    setSubmitted(true);
    if (!title.trim() || !isDate(start, true) || !isDate(end, true)) return;
    if (dateValue(end) < dateValue(start)) {
      setError('O término deve ser posterior ao início.');
      return;
    }
    saveEvents([
      ...demo.events,
      {
        id: String(Date.now()),
        title: title.trim(),
        type,
        description,
        start,
        end,
      },
    ]);
    router.replace('/events');
  }
  return (
    <Screen title="Eventos" back>
      {demo.user.role !== 'representative' ? (
        <StateMessage
          code="403"
          title="Você não tem acesso"
          description="Somente o representante pode criar eventos."
          icon="lock"
        />
      ) : (
        <Card>
          <AppText variant="highlight">Novo evento</AppText>
          <Field
            label="Título do evento"
            placeholder="Ex.: Reunião da turma"
            value={title}
            onChangeText={setTitle}
            error={submitted && !title.trim() ? 'Informe o título.' : undefined}
          />
          <AppText variant="bodyBold">Tipo</AppText>
          <SegmentedControl
            options={['Prova', 'Reunião', 'Aula', 'Outro']}
            value={type}
            onChange={setType}
          />
          <Field
            label="Descrição"
            placeholder="Informações adicionais"
            multiline
            value={description}
            onChangeText={setDescription}
          />
          <Field
            label="Início"
            placeholder="dd/mm/aaaa --:--"
            value={start}
            onChangeText={setStart}
            maxLength={16}
            error={
              submitted && !isDate(start, true)
                ? 'Use dd/mm/aaaa hh:mm.'
                : undefined
            }
          />
          <Field
            label="Término"
            placeholder="dd/mm/aaaa --:--"
            value={end}
            onChangeText={setEnd}
            maxLength={16}
            error={
              submitted && !isDate(end, true)
                ? 'Use dd/mm/aaaa hh:mm.'
                : undefined
            }
          />
          <Feedback message={error} error />
          <Button label="Cadastrar evento" onPress={save} />
        </Card>
      )}
    </Screen>
  );
}
