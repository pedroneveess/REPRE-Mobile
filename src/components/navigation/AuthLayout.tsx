import {
  ScrollView,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../ui/AppText';
import { colors, sizes, spacing } from '../../theme';

export default function AuthLayout({
  subtitle,
  children,
}: {
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.brand}>
            <AppText variant="brand" tone="onPrimary">
              REPRE
            </AppText>
            <AppText variant="highlight" tone="onPrimaryMuted">
              {subtitle}
            </AppText>
          </View>
          <View style={styles.form}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: sizes.flex, backgroundColor: colors.page },
  flex: { flex: sizes.flex },
  scroll: {
    flexGrow: sizes.flex,
    width: sizes.full,
    maxWidth: sizes.maxWidth,
    alignSelf: 'center',
  },
  brand: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.hero,
    paddingBottom: spacing.xxl,
    gap: spacing.sm,
  },
  form: {
    padding: spacing.xxl,
    gap: spacing.lg,
    width: sizes.full,
    maxWidth: sizes.formMaxWidth,
    alignSelf: 'center',
  },
});
