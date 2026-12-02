import { Text, type TextProps, StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

type Props = TextProps & {
  variant?: keyof typeof typography;
  tone?: keyof typeof colors;
};
export default function AppText({
  variant = 'body',
  tone = 'text',
  style,
  ...props
}: Props) {
  return <Text {...props} style={[typography[variant], styles[tone], style]} />;
}
const styles = StyleSheet.create(
  Object.fromEntries(
    Object.entries(colors).map(([key, color]) => [key, { color }]),
  ) as Record<keyof typeof colors, { color: string }>,
);
