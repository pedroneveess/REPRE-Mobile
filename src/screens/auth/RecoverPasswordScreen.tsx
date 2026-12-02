import { useState } from 'react';
import { router } from 'expo-router';
import AuthLayout from '../../components/navigation/AuthLayout';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import AppText from '../../components/ui/AppText';
import { isEmail } from '../../data/validation';

export default function RecoverPasswordScreen() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthLayout subtitle="Vamos ajudar você a voltar para a sua turma.">
      <AppText variant="title">Recuperar senha</AppText>
      <AppText tone="muted">Enviaremos um link para o seu e-mail.</AppText>
      <Field
        label="E-mail"
        placeholder="voce@email.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        error={
          submitted && !isEmail(email) ? 'Informe um e-mail válido.' : undefined
        }
      />
      <Button
        label="Enviar link"
        onPress={() => {
          setSubmitted(true);
          if (isEmail(email))
            router.push({ pathname: '/states/link-sent', params: { email } });
        }}
      />
      <AppText
        accessibilityRole="link"
        tone="primaryDark"
        onPress={() => router.replace('/login')}
      >
        Voltar ao login
      </AppText>
    </AuthLayout>
  );
}
