import { Image } from "expo-image";
import { useLinkBuilder } from "expo-router/react-navigation";
import { Tabs, type BottomTabBarProps } from "expo-router/js-tabs";

import BottomNavigation from "@/components/common/BottomNavigation";
import { theme } from "@/constants/theme";

const tabs = [
  { name: "chat", title: "채팅", icon: require("@/components/common/assets/chat.svg") },
  { name: "timetable", title: "시간표", icon: require("@/components/common/assets/timetable.svg") },
  {
    name: "index",
    title: "홈",
    icon: require("@/components/common/assets/home.svg"),
  },
  {
    name: "recommendation",
    title: "추천",
    icon: require("@/components/common/assets/recommendation.svg"),
  },
  { name: "mypage", title: "내 정보", icon: require("@/components/common/assets/user.svg") },
] as const;

const iconStyle = { width: theme.size.icon, height: theme.size.icon };

function AppTabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { buildHref } = useLinkBuilder();
  const selectedId = state.routes[state.index].key;

  return (
    <BottomNavigation
      selectedId={selectedId}
      bottomInset={insets.bottom}
      leftInset={insets.left}
      rightInset={insets.right}
      items={tabs.flatMap((tab) => {
        const route = state.routes.find(({ name }) => name === tab.name);
        if (!route) return [];

        const { options } = descriptors[route.key];
        return [
          {
            id: route.key,
            label: options.title ?? tab.title,
            href: buildHref(route.name, route.params),
            accessibilityLabel: options.tabBarAccessibilityLabel,
            testID: options.tabBarButtonTestID,
            renderIcon: ({ selected, color }) => (
              <Image source={tab.icon} tintColor={selected ? color : undefined} style={iconStyle} />
            ),
            onPress: () => {
              const event = emitter.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });
              if (selectedId !== route.key && !event.defaultPrevented) navigateToTab(route.key);
            },
            onLongPress: () => emitter.emit({ type: "tabLongPress", target: route.key }),
          },
        ];
      })}
    />
  );
}

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <AppTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: "홈" }} />
      <Tabs.Screen name="timetable" options={{ title: "시간표" }} />
      <Tabs.Screen name="recommendation" options={{ title: "추천" }} />
      <Tabs.Screen name="chat" options={{ title: "채팅" }} />
      <Tabs.Screen name="mypage" options={{ title: "내 정보" }} />
    </Tabs>
  );
}
