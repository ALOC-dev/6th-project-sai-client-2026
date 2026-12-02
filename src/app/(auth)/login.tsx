import { router } from "expo-router";
import { ActivityIndicator, Button, Pressable, StyleSheet, Text, View } from "react-native";

import { useKakaoLogin } from "@/hooks/useKakaoLogin";

// TODO: theme.ts·공용 버튼이 생기면 토큰과 공용 컴포넌트로 교체
export default function LoginScreen() {
  const { mutate, isPending, error } = useKakaoLogin();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>사이</Text>
      <Pressable
        accessibilityRole="button"
        disabled={isPending}
        onPress={() => mutate()}
        style={styles.kakaoButton}
      >
        {isPending ? <ActivityIndicator /> : <Text>카카오로 시작하기</Text>}
      </Pressable>
      {/* TODO: error.message 대신 에러 종류(ApiError 401·5xx, 네트워크, 카카오 취소)별 사용자 문구로 바꾼다 */}
      {error && <Text style={styles.error}>로그인에 실패했어요. {error.message}</Text>}

      {/* TODO: 임시 홈 이동 버튼. 로그인 흐름이 완성되면 제거 */}
      <Button title="홈 화면으로 이동" onPress={() => router.replace("/(tabs)")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 24, padding: 24 },
  title: { fontSize: 32, fontWeight: "700" },
  kakaoButton: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: "#FEE500",
  },
  error: { color: "#D32F2F", textAlign: "center" },
});
