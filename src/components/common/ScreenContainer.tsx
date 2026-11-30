import { StyleSheet } from "react-native";
import { SafeAreaView, type SafeAreaViewProps } from "react-native-safe-area-context";

import { theme } from "@/constants/theme";

export default function ScreenContainer({ style, ...props }: SafeAreaViewProps) {
  return <SafeAreaView {...props} style={[styles.container, style]} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.surface },
});
