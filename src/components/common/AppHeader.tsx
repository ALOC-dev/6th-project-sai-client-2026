import { Image } from "expo-image";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export type AppHeaderProps = {
  title: string;
  onBack?: () => void;
  onNotifications?: () => void;
  trailing?: ReactNode;
};

export default function AppHeader({ title, onBack, onNotifications, trailing }: AppHeaderProps) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로"
          onPress={onBack}
          style={styles.action}
        >
          <Image source={require("./assets/back.svg")} style={styles.backIcon} />
        </Pressable>
      ) : null}
      <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      {trailing}
      {onNotifications ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="알림"
          onPress={onNotifications}
          style={styles.action}
        >
          <Image source={require("./assets/bell.svg")} style={styles.icon} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: theme.size.headerAction,
    paddingHorizontal: theme.spacing.gutter,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xs,
    backgroundColor: theme.colors.surface,
  },
  title: { ...theme.typography.heading, color: theme.colors.textPrimary, flex: 1 },
  action: {
    width: theme.size.headerAction,
    height: theme.size.headerAction,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { width: theme.size.icon, height: theme.size.icon },
  backIcon: { width: theme.size.backIcon, height: theme.size.backIcon },
});
