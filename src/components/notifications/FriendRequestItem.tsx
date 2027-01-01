import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import { theme } from "@/constants/theme";
import type { Id } from "@/types/common";
import type { Notification } from "@/types/notification";

type FriendRequestItemProps = {
  notification: Notification;
  onRespond: (friendRequestId: Id, accept: boolean) => void;
};

export default function FriendRequestItem({ notification, onRespond }: FriendRequestItemProps) {
  const { actor, referenceId } = notification;

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        {actor.profileImageUrl ? (
          <Image
            source={{ uri: actor.profileImageUrl }}
            style={styles.profileImage}
            contentFit="cover"
          />
        ) : (
          <Text style={styles.initial}>{actor.nickname.charAt(0)}</Text>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.nickname} numberOfLines={1}>
          {actor.nickname}
        </Text>
        <Text style={styles.description}>친구 요청</Text>
      </View>

      <View style={styles.actions}>
        <AppButton
          title="수락"
          variant="compact"
          disabled={referenceId === null}
          onPress={() => {
            if (referenceId !== null) {
              onRespond(referenceId, true);
            }
          }}
        />
        <AppButton
          title="삭제"
          variant="compact"
          disabled={referenceId === null}
          onPress={() => {
            if (referenceId !== null) {
              onRespond(referenceId, false);
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: theme.colors.accentLight,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  initial: {
    ...theme.typography.label,
    color: theme.colors.accentDark,
  },
  info: {
    flex: 1,
    minWidth: 0,
    gap: theme.spacing.xxs,
  },
  nickname: {
    ...theme.typography.body,
    fontFamily: theme.font.semibold,
    color: theme.colors.textPrimary,
  },
  description: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  actions: {
    flexDirection: "row",
    gap: theme.spacing.lg,
  },
});
