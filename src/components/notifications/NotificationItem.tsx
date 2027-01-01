import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import type { Notification } from "@/types/notification";

type NotificationItemProps = {
  notification: Notification;
};

function getNotificationContent(notification: Notification) {
  const { type, actor, requestStatus } = notification;
  const nickname = actor.nickname;

  switch (type) {
    case "FRIEND_REQUEST":
      return {
        title: "친구 추가 요청",
        description:
          requestStatus === "ACCEPTED"
            ? `${nickname}님의 친구 요청을 수락했어요.`
            : requestStatus === "REJECTED"
              ? `${nickname}님의 친구 요청을 거절했어요.`
              : `${nickname}님이 친구 요청을 보냈어요.`,
      };

    case "FRIEND_ACCEPTED":
      return {
        title: "친구 요청 수락",
        description: `${nickname}님이 친구 요청을 수락했어요.`,
      };

    case "POKE":
      return {
        title: "친구가 콕 찔렀어요",
        description: `${nickname}님이 나를 콕 찔렀어요.`,
      };

    case "CHAT_INVITE":
      return {
        title: "새로운 채팅 초대",
        description: `${nickname}님이 채팅에 초대했어요.`,
      };
  }
}

export default function NotificationItem({ notification }: NotificationItemProps) {
  const { title, description } = getNotificationContent(notification);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.xl,
    borderBottomWidth: theme.border.default,
    borderBottomColor: theme.colors.border,
  },
  title: {
    ...theme.typography.body,
    fontFamily: theme.font.semibold,
    color: theme.colors.textPrimary,
  },
  description: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
});
