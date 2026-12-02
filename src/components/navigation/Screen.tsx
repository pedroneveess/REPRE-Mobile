import { router, Redirect } from 'expo-router';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../ui/AppText';
import Chip from '../ui/Chip';
import IconButton from '../ui/IconButton';
import BottomBar from './BottomBar';
import { demo } from '../../data/demo';
import { colors, sizes, spacing } from '../../theme';

type Props = {
  title: string;
  chip?: string;
  active?: string;
  back?: boolean;
  children: React.ReactNode;
  action?: React.ReactNode;
  floating?: React.ReactNode;
};
export default function Screen({
  title,
  chip,
  active = 'Mais',
  back,
  children,
  action,
  floating,
}: Props) {
  if (!demo.signedIn) return <Redirect href="/login" />;
  if (!demo.joined) return <Redirect href="/join-classroom" />;
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            {back && (
              <IconButton
                icon="arrow-left"
                label="Voltar"
                onPress={() =>
                  router.canGoBack() ? router.back() : router.replace('/tasks')
                }
              />
            )}
            <AppText variant="title" style={styles.title}>
              {title}
            </AppText>
            {action}
          </View>
          {chip && <Chip label={chip} />}
        </View>
        <View style={styles.body}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.content,
              !!floating && styles.withFloating,
            ]}
          >
            {children}
          </ScrollView>
          {floating}
        </View>
        <BottomBar active={active} />
      </KeyboardAvoidingView>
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
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  title: { flex: sizes.flex },
  body: { flex: sizes.flex },
  content: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
    flexGrow: sizes.flex,
  },
  withFloating: { paddingBottom: spacing.floatingClearance },
});
