import { Feather } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { View, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import AppText from '../ui/AppText';
import { colors, sizes, spacing } from '../../theme';

const tabs: {
  label: string;
  path: Href;
  icon: React.ComponentProps<typeof Feather>['name'];
}[] = [
  { label: 'Tarefas', path: '/tasks', icon: 'check-square' },
  { label: 'Desempenho', path: '/performance', icon: 'bar-chart-2' },
  { label: 'Avisos', path: '/notices', icon: 'bell' },
  { label: 'Turma', path: '/classroom', icon: 'users' },
  { label: 'Mais', path: '/more', icon: 'more-horizontal' },
];
export default function BottomBar({ active }: { active: string }) {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.label}
          accessibilityRole="tab"
          accessibilityLabel={tab.label}
          accessibilityState={{ selected: active === tab.label }}
          onPress={() => router.replace(tab.path)}
          style={styles.tab}
        >
          <Feather
            name={tab.icon}
            size={sizes.tabIcon}
            color={active === tab.label ? colors.primaryDark : colors.muted}
          />
          <AppText
            variant={width < sizes.compactWidth ? 'compactCaption' : 'caption'}
            tone={active === tab.label ? 'primaryDark' : 'muted'}
            numberOfLines={1}
          >
            {tab.label}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    minHeight: sizes.tabBar,
    backgroundColor: colors.surface,
    borderTopWidth: sizes.border,
    borderColor: colors.border,
  },
  tab: {
    flex: sizes.flex,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.tiny,
    paddingVertical: spacing.sm,
  },
});
