import {
  Modal,
  View,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from './AppText';
import IconButton from './IconButton';
import { colors, sizes, spacing, typography } from '../../theme';

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};
export default function Sheet({ visible, title, onClose, children }: Props) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityRole="button"
          accessibilityLabel="Fechar janela"
          onPress={onClose}
        />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.heading}>
            <AppText variant="highlight">{title}</AppText>
            <View style={styles.close}>
              <IconButton icon="x" label="Fechar" onPress={onClose} />
            </View>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: sizes.flex,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: sizes.radii.sheet,
    borderTopRightRadius: sizes.radii.sheet,
    maxHeight: sizes.sheetMaxHeight,
    width: sizes.full,
    maxWidth: sizes.maxWidth,
    alignSelf: 'center',
    paddingTop: spacing.lg,
  },
  handle: {
    width: sizes.handleWidth,
    height: sizes.handleHeight,
    borderRadius: sizes.radii.tiny,
    backgroundColor: colors.inputBorder,
    alignSelf: 'center',
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    minHeight: typography.highlight.lineHeight,
  },
  close: { position: 'absolute', right: spacing.lg },
  content: { gap: spacing.lg, padding: spacing.lg, paddingBottom: spacing.xxl },
});
