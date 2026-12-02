import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppText from '../src/components/ui/AppText';
import { colors } from '../src/theme';

export { default as ErrorBoundary } from '../src/screens/states/RouteErrorScreen';

export default function RootLayout() {
  const [loaded, error] = useFonts({
    FigtreeMedium: require('../assets/fonts/Figtree-Medium.ttf'),
    FigtreeBold: require('../assets/fonts/Figtree-Bold.ttf'),
    FigtreeExtraBold: require('../assets/fonts/Figtree-ExtraBold.ttf'),
  });
  if (error)
    return (
      <AppText>
        Não foi possível carregar as fontes. Reinicie o aplicativo.
      </AppText>
    );
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.page },
        }}
      />
    </SafeAreaProvider>
  );
}
