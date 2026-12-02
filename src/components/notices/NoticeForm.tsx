import { useState } from 'react';
import AppText from '../ui/AppText';
import Field from '../ui/Field';
import Button from '../ui/Button';
import Chip from '../ui/Chip';
import { classroom } from '../../data/classroom';
import type { Notice } from '../../types/models';
export default function NoticeForm({
  onSave,
}: {
  onSave: (notice: Notice) => void;
}) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <Field
        label="Título"
        placeholder="Ex.: Prova remarcada"
        value={title}
        onChangeText={setTitle}
        error={submitted && !title.trim() ? 'Informe o título.' : undefined}
      />
      <Field
        label="Mensagem"
        placeholder="Escreva o aviso"
        multiline
        value={message}
        onChangeText={setMessage}
        error={submitted && !message.trim() ? 'Escreva a mensagem.' : undefined}
      />
      <AppText variant="bodyBold">Publicar para</AppText>
      <Chip label={'Turma ' + classroom.name} />
      <Button
        label="Publicar aviso"
        onPress={() => {
          setSubmitted(true);
          if (title.trim() && message.trim())
            onSave({
              id: String(Date.now()),
              title: title.trim(),
              message: message.trim(),
              author: 'Representante',
              initials: 'RE',
              date: '14/10',
              audience: 'Turma',
            });
        }}
      />
    </>
  );
}
