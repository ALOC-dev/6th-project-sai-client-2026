import { StyleSheet, Text, View } from "react-native";

import NotificationItem from "@/components/notifications/NotificationItem";
import { theme } from "@/constants/theme";
import type { Notification } from "@/types/notification";

type NotificationListProps = {
  notifications: Notification[];
};

export default function NotificationList({ notifications }: NotificationListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>기본 알림</Text>

      {notifications.length === 0 ? (
        <Text style={styles.emptyText}>새로운 알림이 없어요.</Text>
      ) : (
        notifications.map((notification) => (
          <NotificationItem key={notification.notificationId} notification={notification} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
  },
  emptyText: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
    paddingVertical: theme.spacing.xl,
    textAlign: "center",
  },
});
