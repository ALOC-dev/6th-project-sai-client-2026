import { useRouter } from "expo-router";

import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";

import ScreenContainer from "@/components/common/ScreenContainer";
import { theme } from "@/constants/theme";
import { useHomeData } from "@/hooks/useHomeData";

import FreeFriendList from "./FreeFriendList";
import FreeTimeCard from "./FreeTimeCard";
import HomeHeader from "./HomeHeader";
import ScheduleTimeline from "./ScheduleTimeline";

export default function HomeScreen() {
  const router = useRouter();
  const home = useHomeData();

  if (home.isLoading) {
    return (
      <ScreenContainer edges={["top", "left", "right"]}>
        <View style={styles.stateContainer}>
          <ActivityIndicator size="large" color={theme.colors.accent} />
          <Text style={styles.stateText}>홈 정보를 불러오고 있어요</Text>
        </View>
      </ScreenContainer>
    );
  }

  if (home.isError) {
    return (
      <ScreenContainer edges={["top", "left", "right"]}>
        <View style={styles.stateContainer}>
          <Text style={styles.stateText}>홈 정보를 불러오지 못했어요</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <HomeHeader onNotifications={() => router.push("/notifications")} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>안녕하세요, {home.nickname}님</Text>

          <Text style={styles.statusText}>{home.statusText}</Text>
        </View>

        <FreeTimeCard
          remainingTime={home.remainingTime}
          nextClassName={home.nextClassName}
          nextClassTime={home.nextClassTime}
          onFindPlace={() => router.navigate("/(tabs)/recommendation")}
        >
          <ScheduleTimeline {...home.timeline} />
        </FreeTimeCard>

        <FreeFriendList
          friends={home.freeFriends}
          onFriendPress={() => {
            // TODO: openDirectChat(friendId) 연동
          }}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: theme.spacing.gutter,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  greeting: {
    gap: theme.spacing.xs,
  },
  greetingText: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
  statusText: {
    ...theme.typography.heading,
    color: theme.colors.textPrimary,
  },

  stateContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.lg,
  },
  stateText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
