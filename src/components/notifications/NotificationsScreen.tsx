import { useRouter } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppHeader from "@/components/common/AppHeader";
import ScreenContainer from "@/components/common/ScreenContainer";
import FriendRequestList from "@/components/notifications/FriendRequestList";
import NotificationList from "@/components/notifications/NotificationList";
import { theme } from "@/constants/theme";
import { useNotifications } from "@/hooks/useNotifications";
import type { Id } from "@/types/common";

export default function NotificationsScreen() {
  const router = useRouter();

  const {
    friendRequests,
    generalNotifications,
    isLoading,
    isError,
    refetch,
    respondFriendRequest,
    isResponding,
    isRespondError,
  } = useNotifications();

  function handleRespond(friendRequestId: Id, accept: boolean) {
    if (isResponding) return;

    respondFriendRequest({
      friendRequestId,
      accept,
    });
  }

  return (
    <ScreenContainer>
      <AppHeader
        title="알림"
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/(tabs)");
          }
        }}
      />

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.accent} />
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>알림을 불러오지 못했어요.</Text>
          <AppButton title="다시 시도" variant="outline" onPress={() => void refetch()} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <FriendRequestList requests={friendRequests} onRespond={handleRespond} />

          {isRespondError && (
            <Text style={styles.errorText}>친구 요청을 처리하지 못했어요. 다시 시도해 주세요.</Text>
          )}
          <NotificationList notifications={generalNotifications} />
        </ScrollView>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: theme.spacing.gutter,
    paddingVertical: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xl,
  },
  errorText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
