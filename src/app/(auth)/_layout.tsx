import { Stack } from "expo-router";

import { useAuthGate } from "@/hooks/useAuthGate";

export default function AuthLayout() {
  const { signedIn, needsSetup } = useAuthGate();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && needsSetup}>
        <Stack.Screen name="initial-setup" />
      </Stack.Protected>
    </Stack>
  );
}
