import { QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { queryClient } from "@/api/queryClient";
import { BootstrapError } from "@/components/auth/BootstrapError";
import { theme } from "@/constants/theme";
import { bootstrapAuth } from "@/hooks/useAuth";
import { useAuthGate } from "@/hooks/useAuthGate";

const fonts = {
  [theme.font.regular]: require("@/constants/fonts/Pretendard-Regular.otf"),
  [theme.font.semibold]: require("@/constants/fonts/Pretendard-SemiBold.otf"),
  [theme.font.bold]: require("@/constants/fonts/Pretendard-Bold.otf"),
};

// 폰트와 로그인 상태를 확인할 때까지 스플래시를 유지한다.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fonts);

  if (!fontsLoaded && !fontError) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigator />
    </QueryClientProvider>
  );
}

function RootNavigator() {
  const { ready, signedIn, needsSetup, error, retry } = useAuthGate();

  useEffect(() => {
    void bootstrapAuth();
  }, []);

  useEffect(() => {
    if (ready || error) SplashScreen.hide();
  }, [ready, error]);

  if (error) return <BootstrapError onRetry={retry} />;
  if (!ready) return null;

  // 가드가 바뀌면 Expo Router가 알맞은 화면으로 보내고 이전 기록을 지운다.
  // 로그인 뒤 화면은 모두 여기에 나열한다. 나열하지 않은 라우트는 보호되지 않는다.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!signedIn || needsSetup}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      {/* redirectTo가 없으면 기본 이동 대상이 "/"(탭 홈)인데, 로그아웃 상태에선 그것도 막혀 있어 Unmatched Route가 된다. */}
      <Stack.Protected guard={signedIn && !needsSetup} redirectTo="/login">
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[chatRoomId]" />
        <Stack.Screen name="notifications/index" />
      </Stack.Protected>
    </Stack>
  );
}
