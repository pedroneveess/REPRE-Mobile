import { useState } from 'react';
import Field from '../ui/Field';
import AppText from '../ui/AppText';
import SegmentedControl from '../ui/SegmentedControl';
import Button from '../ui/Button';
import type { Task, Priority } from '../../types/models';
import { isDate } from '../../data/validation';

type Props = { task?: Task; onSave: (task: Task) => void };
export default function TaskForm({ task, onSave }: Props) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [due, setDue] = useState(task?.due ?? '');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'Média');
  const [submitted, setSubmitted] = useState(false);
  function save() {
    setSubmitted(true);
    if (!title.trim() || !isDate(due, true)) return;
    onSave({
      id: task?.id ?? String(Date.now()),
      title: title.trim(),
      description,
      due,
      priority,
      subject: task?.subject ?? 'Turma',
      completed: task?.completed ?? false,
      overdue: task?.overdue ?? false,
    });
  }
  return (
    <>
      <Field
        label="Título"
        placeholder="Ex.: Lista de exercícios 4"
        value={title}
        onChangeText={setTitle}
        error={submitted && !title.trim() ? 'Informe o título.' : undefined}
      />
      {task && (
        <Field
          label="Descrição"
          placeholder="Descrição da tarefa"
          value={description}
          onChangeText={setDescription}
          multiline
        />
      )}
      <Field
        label="Entrega"
        placeholder="dd/mm/aaaa --:--"
        value={due}
        onChangeText={setDue}
        maxLength={16}
        error={
          submitted && !isDate(due, true)
            ? 'Use uma data válida: dd/mm/aaaa hh:mm.'
            : undefined
        }
      />
      <AppText variant="bodyBold">Prioridade</AppText>
      <SegmentedControl
        options={['Baixa', 'Média', 'Alta']}
        value={priority}
        onChange={(value) => setPriority(value as Priority)}
      />
      <Button
        label={task ? 'Salvar alterações' : 'Criar tarefa'}
        onPress={save}
      />
    </>
  );
}
