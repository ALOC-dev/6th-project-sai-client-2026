import { StyleSheet, Text, View } from "react-native";

import FriendRequestItem from "@/components/notifications/FriendRequestItem";
import { theme } from "@/constants/theme";
import type { Id } from "@/types/common";
import type { Notification } from "@/types/notification";

type FriendRequestListProps = {
  requests: Notification[];
  onRespond: (friendRequestId: Id, accept: boolean) => void;
};

export default function FriendRequestList({ requests, onRespond }: FriendRequestListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>친구 추가 요청</Text>
        <Text style={styles.count}>{requests.length}건</Text>
      </View>

      {requests.length === 0 ? (
        <Text style={styles.emptyText}>새로운 친구 요청이 없어요.</Text>
      ) : (
        requests.map((request) => (
          <FriendRequestItem
            key={request.notificationId}
            notification={request}
            onRespond={onRespond}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
    borderBottomWidth: theme.border.default,
    borderBottomColor: theme.colors.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
  },
  count: {
    ...theme.typography.meta,
    color: theme.colors.accentDark,
  },
  emptyText: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
    paddingVertical: theme.spacing.xl,
    textAlign: "center",
  },
});
