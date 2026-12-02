import { router } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import Card from '../../components/ui/Card';
import MenuRow from '../../components/ui/MenuRow';
import { organizations } from '../../data/organizations';

export default function OrganizationsScreen() {
  return (
    <Screen title="Organizações" back>
      {organizations.map((organization) => (
        <Card key={organization.id}>
          <MenuRow
            label={organization.name}
            subtitle={organization.description}
            icon="users"
            onPress={() =>
              router.push({
                pathname: '/organizations/[id]',
                params: { id: organization.id },
              })
            }
          />
        </Card>
      ))}
    </Screen>
  );
}
