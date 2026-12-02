import { useState } from 'react';
import { router } from 'expo-router';
import AuthLayout from '../../components/navigation/AuthLayout';
import Field from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import AppText from '../../components/ui/AppText';
import { demo } from '../../data/demo';
import { isDate, isEmail } from '../../data/validation';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  function register() {
    setSubmitted(true);
    if (
      !name.trim() ||
      !isDate(birthday) ||
      !isEmail(email) ||
      password.length < 8
    )
      return;
    demo.user = {
      name: name.trim(),
      birthday,
      email: email.trim(),
      role: 'student',
    };
    demo.signedIn = true;
    demo.joined = false;
    router.replace('/join-classroom');
  }
  return (
    <AuthLayout subtitle="Crie sua conta.">
      <Field
        label="Nome completo"
        placeholder="Seu nome"
        value={name}
        onChangeText={setName}
        autoComplete="name"
        error={submitted && !name.trim() ? 'Informe seu nome.' : undefined}
      />
      <Field
        label="Data de nascimento"
        placeholder="dd/mm/aaaa"
        value={birthday}
        onChangeText={setBirthday}
        keyboardType="numbers-and-punctuation"
        maxLength={10}
        error={
          submitted && !isDate(birthday)
            ? 'Informe uma data válida: dd/mm/aaaa.'
            : undefined
        }
      />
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
      <Field
        label="Senha"
        placeholder="Mínimo de 8 caracteres"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={
          submitted && password.length < 8
            ? 'Use pelo menos 8 caracteres.'
            : undefined
        }
      />
      <Button label="Criar conta" onPress={register} />
      <AppText
        accessibilityRole="link"
        tone="primaryDark"
        onPress={() => router.replace('/login')}
      >
        Já tem conta? Entrar
      </AppText>
    </AuthLayout>
  );
}
