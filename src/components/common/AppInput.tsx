import { useState, type ReactNode, type ComponentProps } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";

import { theme } from "@/constants/theme";

export type AppInputProps = TextInputProps & {
  ref?: ComponentProps<typeof TextInput>["ref"];
  label?: string;
  helperText?: string;
  error?: string;
  suffix?: ReactNode;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
};

export default function AppInput({
  ref,
  label,
  helperText,
  error,
  suffix,
  disabled = false,
  editable = true,
  onFocus,
  onBlur,
  style,
  containerStyle,
  accessibilityLabel,
  accessibilityState,
  placeholderTextColor = theme.colors.textSecondary,
  ...props
}: AppInputProps) {
  const [focused, setFocused] = useState(false);
  const unavailable = disabled || !editable;
  const message = error || helperText;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.control,
          unavailable && styles.disabled,
          focused && !unavailable && styles.focused,
          error && styles.error,
        ]}
      >
        <TextInput
          {...props}
          ref={ref}
          editable={!unavailable}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ ...accessibilityState, disabled: unavailable }}
          placeholderTextColor={placeholderTextColor}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, unavailable && styles.muted, style]}
        />
        {typeof suffix === "string" || typeof suffix === "number" ? (
          <Text style={[theme.typography.body, styles.muted]}>{suffix}</Text>
        ) : (
          suffix
        )}
      </View>
      {message ? (
        <Text accessibilityLiveRegion="polite" style={[styles.helper, error && styles.errorText]}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: theme.spacing.md },
  label: { ...theme.typography.label, color: theme.colors.textPrimary },
  control: {
    minHeight: theme.size.input,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.radius.control,
    borderWidth: theme.border.default,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  input: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
    minWidth: 0,
    padding: 0,
    alignSelf: "stretch",
  },
  helper: { ...theme.typography.caption, color: theme.colors.textSecondary },
  muted: { color: theme.colors.textSecondary },
  focused: { borderColor: theme.colors.accent, borderWidth: theme.border.focus },
  error: { borderColor: theme.colors.fieldError, borderWidth: theme.border.focus },
  errorText: { color: theme.colors.fieldError },
  disabled: { backgroundColor: theme.colors.background },
});
