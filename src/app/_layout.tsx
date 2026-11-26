import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";

import { queryClient } from "@/api/queryClient";
import { theme } from "@/constants/theme";

const fonts = {
  [theme.font.regular]: require("@/constants/fonts/Pretendard-Regular.otf"),
  [theme.font.semibold]: require("@/constants/fonts/Pretendard-SemiBold.otf"),
  [theme.font.bold]: require("@/constants/fonts/Pretendard-Bold.otf"),
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fonts);

  if (!fontsLoaded && !fontError) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="chat/[chatRoomId]" />
      </Stack>
    </QueryClientProvider>
  );
}
