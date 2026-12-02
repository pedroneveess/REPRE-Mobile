import { useState } from 'react';
import Screen from '../../components/navigation/Screen';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import Feedback from '../../components/ui/Feedback';
import Chip from '../../components/ui/Chip';
import { demo } from '../../data/demo';
import { isEmail, isDate } from '../../data/validation';

export default function ProfileScreen() {
  const [name, setName] = useState(demo.user.name);
  const [birthday, setBirthday] = useState(demo.user.birthday);
  const [email, setEmail] = useState(demo.user.email);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState('');
  function save() {
    setSubmitted(true);
    if (!name.trim() || !isEmail(email) || (birthday && !isDate(birthday)))
      return;
    demo.user = {
      ...demo.user,
      name: name.trim(),
      email: email.trim(),
      birthday,
    };
    setFeedback('Perfil atualizado com sucesso.');
  }
  return (
    <Screen title="Perfil" back>
      <Chip
        label={demo.user.role === 'representative' ? 'Representante' : 'Aluno'}
      />
      <Field
        label="Nome completo"
        value={name}
        onChangeText={setName}
        error={submitted && !name.trim() ? 'Informe seu nome.' : undefined}
      />
      <Field
        label="Data de nascimento"
        placeholder="dd/mm/aaaa"
        value={birthday}
        onChangeText={setBirthday}
        maxLength={10}
        error={
          submitted && birthday && !isDate(birthday)
            ? 'Informe uma data válida.'
            : undefined
        }
      />
      <Field
        label="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        error={
          submitted && !isEmail(email) ? 'Informe um e-mail válido.' : undefined
        }
      />
      <Feedback message={feedback} />
      <Button label="Salvar alterações" onPress={save} />
    </Screen>
  );
}
