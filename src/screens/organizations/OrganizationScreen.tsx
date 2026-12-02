import { useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import Screen from '../../components/navigation/Screen';
import AppText from '../../components/ui/AppText';
import SegmentedControl from '../../components/ui/SegmentedControl';
import NoticeCard from '../../components/notices/NoticeCard';
import MemberRow from '../../components/classrooms/MemberRow';
import StateMessage from '../../components/feedback/StateMessage';
import Card from '../../components/ui/Card';
import { organizations } from '../../data/organizations';
import { members } from '../../data/users';
import { demo } from '../../data/demo';

export default function OrganizationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const organization = organizations.find((item) => item.id === id);
  const [tab, setTab] = useState('Publicações');
  return (
    <Screen title="Organizações" back>
      {organization ? (
        <>
          <AppText variant="title">{organization.name}</AppText>
          <SegmentedControl
            options={['Publicações', 'Membros']}
            value={tab}
            onChange={setTab}
          />
          {tab === 'Publicações' ? (
            demo.notices
              .filter((notice) => notice.audience === organization.name)
              .map((notice) => <NoticeCard key={notice.id} notice={notice} />)
          ) : (
            <Card>
              {members.slice(0, 3).map((member) => (
                <MemberRow key={member.id} member={member} />
              ))}
            </Card>
          )}
        </>
      ) : (
        <StateMessage
          title="Organização não encontrada"
          description="Volte para consultar as organizações disponíveis."
        />
      )}
    </Screen>
  );
}
