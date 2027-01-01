import { Image } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";

import { theme } from "@/constants/theme";

type HomeHeaderProps = {
  onNotifications?: () => void;
};

export default function HomeHeader({ onNotifications }: HomeHeaderProps) {
  return (
    <View style={styles.header}>
      <Image source={require("./assets/logo.svg")} style={styles.logo} contentFit="contain" />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="알림"
        onPress={onNotifications}
        disabled={!onNotifications}
        style={styles.action}
      >
        <Image source={require("../common/assets/bell.svg")} style={styles.icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing.gutter,
    paddingVertical: theme.spacing.md,
  },
  logo: {
    width: 104,
    height: 44,
  },
  action: {
    width: theme.size.headerAction,
    height: theme.size.headerAction,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: theme.size.icon,
    height: theme.size.icon,
  },
});
