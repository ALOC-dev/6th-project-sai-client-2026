import { PlatformPressable } from "expo-router/react-navigation";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export type BottomNavigationItem = {
  id: string;
  label: string;
  renderIcon: (state: { selected: boolean; color: string }) => ReactNode;
  onPress: () => void;
  onLongPress?: () => void;
  href?: string;
  accessibilityLabel?: string;
  testID?: string;
  disabled?: boolean;
};

export type BottomNavigationProps = {
  items: readonly BottomNavigationItem[];
  selectedId: string;
  bottomInset?: number;
  leftInset?: number;
  rightInset?: number;
};

export default function BottomNavigation({
  items,
  selectedId,
  bottomInset = 0,
  leftInset = 0,
  rightInset = 0,
}: BottomNavigationProps) {
  return (
    <View
      style={[
        styles.safeArea,
        { paddingBottom: bottomInset, paddingLeft: leftInset, paddingRight: rightInset },
      ]}
    >
      <View accessibilityRole="tablist" style={styles.bar}>
        {items.map(({ id, label, renderIcon, disabled, accessibilityLabel, ...props }) => {
          const selected = id === selectedId;
          const color = selected ? theme.colors.accent : theme.colors.navigationInactive;

          return (
            <PlatformPressable
              {...props}
              key={id}
              accessibilityRole="tab"
              accessibilityLabel={accessibilityLabel ?? label}
              accessibilityState={{ selected, disabled }}
              disabled={disabled}
              style={[styles.item, disabled && styles.disabled]}
            >
              {renderIcon({ selected, color })}
              <Text numberOfLines={1} style={[styles.label, { color }]}>
                {label}
              </Text>
            </PlatformPressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: theme.colors.surface },
  bar: {
    width: "100%",
    maxWidth: theme.size.navigationMaxWidth,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.gutter,
    paddingVertical: theme.spacing.gutter,
    flexDirection: "row",
  },
  item: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.sm,
  },
  label: theme.typography.tab,
  disabled: { opacity: 0.5 },
});
