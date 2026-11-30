import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export type AppTagProps = {
  label: string;
  icon?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  variant?: "filter" | "summary";
  onPress?: () => void;
};

export default function AppTag({
  label,
  icon,
  selected = false,
  disabled = false,
  variant = "filter",
  onPress,
}: AppTagProps) {
  const summary = variant === "summary";
  const style = [
    styles.tag,
    summary ? styles.summary : selected && styles.selected,
    disabled && styles.disabled,
  ];
  const content = (
    <>
      {icon}
      <Text style={[styles.text, selected && styles.selectedText, summary && styles.summaryText]}>
        {label}
      </Text>
    </>
  );

  if (!onPress) return <View style={style}>{content}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={style}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.chipVertical,
    backgroundColor: theme.colors.surface,
    borderWidth: theme.border.default,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
  },
  selected: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  summary: { backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primaryLight },
  disabled: { opacity: 0.5 },
  text: { ...theme.typography.tag, color: theme.colors.textSecondary, flexShrink: 1 },
  selectedText: { fontFamily: theme.font.bold, color: theme.colors.surface },
  summaryText: { fontFamily: theme.font.bold, color: theme.colors.accentDark },
});
