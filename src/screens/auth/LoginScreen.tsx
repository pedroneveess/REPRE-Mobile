import { useState } from 'react';
import { router } from 'expo-router';
import AuthLayout from '../../components/navigation/AuthLayout';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import AppText from '../../components/ui/AppText';
import SegmentedControl from '../../components/ui/SegmentedControl';
import { demo } from '../../data/demo';
import { isEmail } from '../../data/validation';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Aluno');
  const [submitted, setSubmitted] = useState(false);
  function login() {
    setSubmitted(true);
    if (!isEmail(email) || password.length < 8) return;
    demo.user = {
      ...demo.user,
      email: email.trim(),
      role: role === 'Aluno' ? 'student' : 'representative',
    };
    demo.signedIn = true;
    router.replace(demo.joined ? '/home' : '/join-classroom');
  }
  return (
    <AuthLayout subtitle="Tarefas e avisos da turma em um só lugar.">
      <Field
        label="E-mail"
        placeholder="voce@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        error={
          submitted && !isEmail(email) ? 'Informe um e-mail válido.' : undefined
        }
      />
      <Field
        label="Senha"
        placeholder="Sua senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="current-password"
        error={
          submitted && password.length < 8
            ? 'Use pelo menos 8 caracteres.'
            : undefined
        }
      />
      <AppText variant="bodyBold">Entrar como</AppText>
      <SegmentedControl
        options={['Aluno', 'Representante']}
        value={role}
        onChange={setRole}
      />
      <Button label="Entrar" onPress={login} />
      <AppText
        accessibilityRole="link"
        tone="primaryDark"
        onPress={() => router.push('/recover-password')}
      >
        Esqueci minha senha
      </AppText>
      <AppText
        accessibilityRole="link"
        tone="primaryDark"
        onPress={() => router.push('/register')}
      >
        Ainda não tem conta? Cadastre-se
      </AppText>
    </AuthLayout>
  );
}
