import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import { theme } from "@/constants/theme";

type FreeTimeCardProps = {
  remainingTime: string;
  nextClassName: string;
  nextClassTime: string;
  onFindPlace: () => void;
  children?: ReactNode;
};

export default function FreeTimeCard({
  remainingTime,
  nextClassName,
  nextClassTime,
  onFindPlace,
  children,
}: FreeTimeCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.summary}>
        <Text style={styles.label}>다음 수업까지</Text>
        <Text style={styles.remainingTime}>{remainingTime}</Text>
      </View>

      <View style={styles.nextClass}>
        <Text style={styles.label}>다음 수업</Text>
        <Text style={styles.className}>{nextClassName}</Text>
        <Text style={styles.classTime}>{nextClassTime}</Text>
      </View>

      {children}

      <AppButton title="공강에 갈 곳 찾아보기" onPress={onFindPlace} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.accentLight,
    borderRadius: theme.radius.control,
    padding: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  summary: {
    alignItems: "center",
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
  remainingTime: {
    ...theme.typography.heading,
    color: theme.colors.accentDark,
  },
  nextClass: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  className: {
    ...theme.typography.label,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  classTime: {
    ...theme.typography.label,
    color: theme.colors.accentDark,
  },
});
