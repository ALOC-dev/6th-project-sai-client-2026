import { StyleSheet, Text, View } from "react-native";

import KakaoLoginButton from "@/components/auth/KakaoLoginButton";
import AppButton from "@/components/common/AppButton";
import ScreenContainer from "@/components/common/ScreenContainer";
import { theme } from "@/constants/theme";
import { useDevLogin } from "@/hooks/useDevLogin";
import { useKakaoLogin } from "@/hooks/useKakaoLogin";

export default function LoginScreen() {
  const { mutate, isPending, error } = useKakaoLogin();
  const devLogin = useDevLogin();

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Text style={styles.title}>사이</Text>
        <KakaoLoginButton loading={isPending} onPress={() => mutate()} />
        {/* TODO: error.message 대신 에러 종류(ApiError 401·5xx, 네트워크, 카카오 취소)별 사용자 문구로 바꾼다 */}
        {error && <Text style={styles.error}>로그인에 실패했어요. {error.message}</Text>}

        {/* TODO: 개발용 임시 로그인. 카카오 SDK 연동 후 제거 */}
        {__DEV__ && (
          <>
            <AppButton
              title={devLogin.isPending ? "로그인 중…" : "개발용 로그인"}
              variant="outline"
              disabled={devLogin.isPending}
              onPress={() => devLogin.mutate()}
            />
            {devLogin.error && (
              <Text style={styles.error}>개발용 로그인 실패: {devLogin.error.message}</Text>
            )}
          </>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xl,
    padding: theme.spacing.gutter,
  },
  title: { ...theme.typography.heading, color: theme.colors.textPrimary },
  error: { ...theme.typography.small, color: theme.colors.fieldError, textAlign: "center" },
});
