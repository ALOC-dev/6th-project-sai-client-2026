import { Pressable, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import type { Friend } from "@/types/friend";

type FreeFriend = Pick<Friend, "friendId" | "nickname"> & {
  remainingTime: string;
};

type FreeFriendListProps = {
  friends: FreeFriend[];
  onFriendPress: (friendId: Friend["friendId"]) => void;
};

export default function FreeFriendList({ friends, onFriendPress }: FreeFriendListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>지금 만날 수 있는 친구</Text>
        <Text style={styles.count}>{friends.length}명</Text>
      </View>

      {friends.map((friend) => (
        <Pressable
          key={friend.friendId}
          accessibilityRole="button"
          onPress={() => onFriendPress(friend.friendId)}
          style={styles.row}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{friend.nickname.charAt(0)}</Text>
          </View>

          <Text style={styles.name}>{friend.nickname}</Text>

          <Text style={styles.remainingTime}>{friend.remainingTime}</Text>

          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    color: theme.colors.textPrimary,
  },
  count: {
    ...theme.typography.label,
    color: theme.colors.accentDark,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: theme.border.default,
    borderBottomColor: theme.colors.border,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.accentLight,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    ...theme.typography.label,
    color: theme.colors.accentDark,
  },
  name: {
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  remainingTime: {
    ...theme.typography.small,
    color: theme.colors.accentDark,
  },
  arrow: {
    ...theme.typography.heading,
    color: theme.colors.textSecondary,
  },
});
