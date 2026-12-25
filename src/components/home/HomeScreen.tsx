import { useRouter } from "expo-router";

import { ScrollView, StyleSheet, Text, View } from "react-native";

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

        <FreeFriendList friends={home.freeFriends} onFriendPress={() => {}} />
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
});
