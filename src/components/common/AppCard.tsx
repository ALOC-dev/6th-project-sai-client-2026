import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { theme } from "@/constants/theme";

export type AppCardProps = {
  title: string;
  meta?: string;
  description?: string;
  children?: ReactNode;
  variant?: "freeTime" | "friend" | "place" | "plan";
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function AppCard({
  title,
  meta,
  description,
  children,
  variant = "friend",
  onPress,
  disabled = false,
  style,
}: AppCardProps) {
  const plan = variant === "plan";
  const titleType = plan
    ? theme.typography.button
    : variant === "freeTime"
      ? theme.typography.cardHeading
      : theme.typography.cardTitle;
  const cardStyle = [styles.card, plan && styles.plan, style];
  const content = (
    <>
      {meta ? (
        <Text
          style={[plan ? theme.typography.compactMeta : theme.typography.meta, styles.secondary]}
        >
          {meta}
        </Text>
      ) : null}
      <Text style={[titleType, styles.title]}>{title}</Text>
      {description ? (
        <Text style={[plan ? theme.typography.caption : theme.typography.small, styles.secondary]}>
          {description}
        </Text>
      ) : null}
      {children}
    </>
  );

  if (!onPress) return <View style={cardStyle}>{content}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [...cardStyle, (pressed || disabled) && styles.muted]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderWidth: theme.border.default,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.control,
  },
  plan: {
    minHeight: theme.size.compactCard,
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.xxs,
  },
  title: { color: theme.colors.textPrimary },
  secondary: { color: theme.colors.textSecondary },
  muted: { opacity: 0.65 },
});
