import { useState } from 'react';
import { Share } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/AppText';
import Button from '../../components/ui/Button';
import Feedback from '../../components/ui/Feedback';
import MemberRow from '../../components/classrooms/MemberRow';
import { members } from '../../data/users';
import { classroom } from '../../data/classroom';
import { demo } from '../../data/demo';

export default function ClassroomScreen() {
  const [feedback, setFeedback] = useState('');
  async function share() {
    try {
      await Share.share({
        message:
          'Entre na turma ' +
          classroom.name +
          ' no REPRE. Código: ' +
          classroom.code,
      });
    } catch {
      setFeedback('Código da turma: ' + classroom.code);
    }
  }
  return (
    <Screen title="Turma" chip={classroom.name} active="Turma">
      <Card>
        {members.map((member) => (
          <MemberRow key={member.id} member={member} />
        ))}
      </Card>
      {demo.user.role === 'representative' && (
        <Card>
          <AppText variant="heading">Código da turma</AppText>
          <AppText variant="number" selectable>
            {classroom.code}
          </AppText>
          <AppText tone="muted">
            Compartilhe com os alunos para entrarem na turma.
          </AppText>
          <Button label="Compartilhar código" onPress={share} />
        </Card>
      )}
      <Feedback message={feedback} />
      <Button
        label="Entrar em uma turma por código"
        variant="secondary"
        onPress={() => router.push('/join-classroom')}
      />
    </Screen>
  );
}
