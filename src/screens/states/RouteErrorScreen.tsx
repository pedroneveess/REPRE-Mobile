import type { ErrorBoundaryProps } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import StateMessage from '../../components/feedback/StateMessage';
import Button from '../../components/ui/Button';
import { colors, sizes, spacing } from '../../theme';
export default function RouteErrorScreen({ retry }: ErrorBoundaryProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <StateMessage
        code="500"
        title="Algo deu errado"
        description="Não foi possível concluir o que você pediu. Tente de novo em instantes."
        icon="alert-triangle"
        danger
      >
        <Button label="Tentar de novo" onPress={retry} />
      </StateMessage>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: sizes.flex,
    backgroundColor: colors.page,
    padding: spacing.xxl,
  },
});
