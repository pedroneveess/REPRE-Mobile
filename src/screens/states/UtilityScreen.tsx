import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../../components/ui/AppText';
import Button from '../../components/ui/Button';
import Feedback from '../../components/ui/Feedback';
import StateMessage from '../../components/feedback/StateMessage';
import Screen from '../../components/navigation/Screen';
import { utilityStates } from '../../data/states';
import { demo } from '../../data/demo';
import { colors, sizes, spacing } from '../../theme';

export default function UtilityScreen({
  state: suppliedState,
}: {
  state?: string;
}) {
  const { state: routeState, email } = useLocalSearchParams<{
    state: string;
    email?: string;
  }>();
  const state = suppliedState ?? routeState ?? 'not-found';
  const entry = utilityStates[state] ?? utilityStates['not-found'];
  const [feedback, setFeedback] = useState('');
  function home() {
    router.replace(
      demo.signedIn ? (demo.joined ? '/home' : '/join-classroom') : '/login',
    );
  }
  function act() {
    if (state === 'session-expired' || state === 'link-sent') {
      demo.signedIn = false;
      router.replace('/login');
    } else if (state === 'forbidden') router.replace('/tasks');
    else home();
  }
  const content = (
    <StateMessage
      {...entry}
      description={
        state === 'link-sent'
          ? 'Enviamos um link para redefinir a senha para ' +
            (email ?? 'ana@email.com') +
            '.'
          : entry.description
      }
    >
      <Feedback message={feedback} />
      <Button label={entry.action} onPress={act} />
      {entry.secondary && (
        <Button
          label={entry.secondary}
          variant="secondary"
          onPress={() => {
            if (state === 'link-sent')
              setFeedback('Link reenviado. Confira sua caixa de entrada.');
            else if (state === 'not-found' && router.canGoBack()) router.back();
            else home();
          }}
        />
      )}
    </StateMessage>
  );
  if (state === 'forbidden')
    return (
      <Screen title="Nova tarefa" active="Tarefas" back>
        {content}
      </Screen>
    );
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.brand}>
          <View style={styles.mark}>
            <AppText variant="bodyBold" tone="onPrimary">
              R
            </AppText>
          </View>
          <AppText variant="highlight">REPRE</AppText>
        </View>
        {content}
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: sizes.flex, backgroundColor: colors.page },
  container: {
    flex: sizes.flex,
    width: sizes.full,
    maxWidth: sizes.maxWidth,
    alignSelf: 'center',
    padding: spacing.xxl,
  },
  brand: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
  mark: {
    width: sizes.chip,
    height: sizes.chip,
    backgroundColor: colors.primary,
    borderRadius: sizes.radii.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
