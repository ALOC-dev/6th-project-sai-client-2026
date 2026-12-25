import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, type PressableProps } from "react-native";

import { theme } from "@/constants/theme";

export type AppButtonProps = Omit<PressableProps, "children" | "onPress"> & {
  title: string;
  onPress: NonNullable<PressableProps["onPress"]>;
  variant?: "primary" | "secondary" | "outline" | "compact";
  icon?: ReactNode;
};

export default function AppButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  icon,
  style,
  accessibilityState,
  ...props
}: AppButtonProps) {
  return (
    <Pressable
      {...props}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ ...accessibilityState, disabled }}
      style={(state) => [
        styles.button,
        styles[variant],
        state.pressed &&
          !disabled &&
          (variant === "primary" ? styles.primaryPressed : styles.pressed),
        disabled && styles.disabled,
        typeof style === "function" ? style(state) : style,
      ]}
    >
      {({ pressed }) => (
        <>
          {icon}
          <Text
            numberOfLines={1}
            style={[
              styles.text,
              variant === "compact" && theme.typography.label,
              variant === "primary" && styles.primaryText,
              variant === "secondary" && styles.secondaryText,
              variant === "primary" && pressed && styles.pressedText,
              disabled && styles.disabledText,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.size.button,
    borderRadius: theme.radius.control,
    paddingHorizontal: theme.spacing.xl,
    flexDirection: "row",
    gap: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
    backgroundColor: theme.colors.surface,
    borderWidth: theme.border.default,
    borderColor: theme.colors.border,
  },
  primary: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  secondary: { borderColor: theme.colors.accent },
  outline: {},
  compact: {
    width: theme.size.compactButton,
    alignSelf: "flex-start",
    paddingHorizontal: theme.spacing.md,
  },
  primaryPressed: {
    backgroundColor: theme.colors.accentPressed,
    borderColor: theme.colors.accentPressed,
  },
  pressed: { opacity: 0.75 },
  disabled: { backgroundColor: theme.colors.border, borderColor: theme.colors.border },
  text: { ...theme.typography.button, color: theme.colors.textPrimary, flexShrink: 1 },
  primaryText: { color: theme.colors.surface },
  secondaryText: { color: theme.colors.accent },
  pressedText: { color: theme.colors.surface },
  disabledText: { color: theme.colors.textSecondary },
});
