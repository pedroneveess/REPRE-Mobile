import { useState } from 'react';
import { Redirect, router } from 'expo-router';
import AuthLayout from '../../components/navigation/AuthLayout';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import AppText from '../../components/ui/AppText';
import Card from '../../components/ui/Card';
import { classroom } from '../../data/classroom';
import { demo } from '../../data/demo';

export default function JoinClassroomScreen() {
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  if (!demo.signedIn) return <Redirect href="/login" />;
  function join() {
    setSubmitted(true);
    if (code.trim().toUpperCase() !== classroom.code) return;
    demo.joined = true;
    router.replace('/home');
  }
  return (
    <AuthLayout subtitle="Sua turma começa aqui.">
      <AppText variant="title">Entrar na turma</AppText>
      <AppText tone="muted">
        Digite o código compartilhado pelo representante.
      </AppText>
      <Field
        label="Código da turma"
        placeholder="Ex.: REPRE26"
        autoCapitalize="characters"
        value={code}
        onChangeText={setCode}
        maxLength={12}
        error={
          submitted && code.trim().toUpperCase() !== classroom.code
            ? 'Código não encontrado. Confira e tente novamente.'
            : undefined
        }
      />
      <Card>
        <AppText variant="heading">{classroom.name}</AppText>
        <AppText tone="muted">Código de convite: {classroom.code}</AppText>
      </Card>
      <Button label="Entrar na turma" onPress={join} />
      <Button
        label={demo.joined ? 'Voltar' : 'Voltar ao login'}
        variant="secondary"
        onPress={() => {
          if (demo.joined) router.back();
          else {
            demo.signedIn = false;
            router.replace('/login');
          }
        }}
      />
    </AuthLayout>
  );
}
