import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import Card from '../../components/ui/Card';
import MenuRow from '../../components/ui/MenuRow';
import { classroom } from '../../data/classroom';
import { organizations } from '../../data/organizations';
import { demo } from '../../data/demo';

export default function MoreScreen() {
  return (
    <Screen title="Mais">
      <Card>
        <MenuRow
          label="Início"
          icon="home"
          onPress={() => router.push('/home')}
        />
      </Card>
      <AppText variant="caption" tone="muted">
        MINHAS TURMAS
      </AppText>
      <Card>
        <MenuRow
          label={classroom.name}
          icon="users"
          onPress={() => router.replace('/classroom')}
        />
        <MenuRow
          label="Entrar por código"
          icon="hash"
          onPress={() => router.push('/join-classroom')}
        />
      </Card>
      <AppText variant="caption" tone="muted">
        ORGANIZAÇÕES
      </AppText>
      <Card>
        {organizations.map((organization) => (
          <MenuRow
            key={organization.id}
            label={organization.name}
            icon="users"
            onPress={() =>
              router.push({
                pathname: '/organizations/[id]',
                params: { id: organization.id },
              })
            }
          />
        ))}
        <MenuRow
          label="Ver organizações"
          icon="grid"
          onPress={() => router.push('/organizations')}
        />
      </Card>
      <AppText variant="caption" tone="muted">
        CONTA
      </AppText>
      <Card>
        <MenuRow
          label="Eventos"
          icon="calendar"
          onPress={() => router.push('/events')}
        />
        <MenuRow
          label="Perfil"
          icon="user"
          onPress={() => router.push('/profile')}
        />
        <MenuRow
          label="Sair"
          icon="log-out"
          danger
          onPress={() => {
            demo.signedIn = false;
            demo.joined = false;
            router.replace('/login');
          }}
        />
      </Card>
    </Screen>
  );
}
