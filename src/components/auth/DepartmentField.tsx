import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

type DepartmentFieldProps = {
  value: string | null;
  expanded: boolean;
  onPress: () => void;
};

/** 누르면 학과 목록을 여는 선택 필드. 모양은 `AppInput`과 맞춘다. */
export default function DepartmentField({ value, expanded, onPress }: DepartmentFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>학과</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="학과"
        accessibilityValue={{ text: value ?? "선택 안 함" }}
        accessibilityHint="누르면 학과 목록이 열립니다"
        accessibilityState={{ expanded }}
        onPress={onPress}
        style={[styles.control, expanded && styles.expanded]}
      >
        <Text numberOfLines={1} style={[styles.value, value === null && styles.placeholder]}>
          {value ?? "학과를 선택해 주세요"}
        </Text>
        <Image source={require("./assets/chevron-down.svg")} style={styles.chevron} />
      </Pressable>
      <Text style={styles.helper}>목록에서 학과를 선택해 주세요.</Text>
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
  expanded: { borderColor: theme.colors.accent, borderWidth: theme.border.focus },
  value: { ...theme.typography.body, color: theme.colors.textPrimary, flex: 1 },
  placeholder: { color: theme.colors.textSecondary },
  chevron: { width: 16, height: 16 },
  helper: { ...theme.typography.caption, color: theme.colors.textSecondary },
});
